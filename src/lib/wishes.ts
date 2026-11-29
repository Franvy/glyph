// Shared winter wish tree (/wish): validation, rate limiting, atomic starlight counts, and /admin moderation.
import { and, count, desc, eq, gt, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/d1";
import { z } from "astro/zod";
import { wishes } from "../db/schema";

export const WISH_STAMPS = ["cat", "star", "fish", "bell"] as const;
export type WishStamp = (typeof WISH_STAMPS)[number];

export interface PublicWish {
  id: number;
  text: string;
  author: string;
  stamp: WishStamp;
  stars: number;
  createdAt: number;
}

export interface AdminWish extends PublicWish {
  hidden: boolean;
}

export interface WishBoard {
  total: number;
  wishes: PublicWish[];
  focused: PublicWish | null;
}

const MAX_WISH_LEN = 60;
const MAX_AUTHOR_LEN = 16;
const RATE_WINDOW_MS = 60_000;
const MAX_PER_MINUTE = 3;
const DUP_WINDOW_MS = 10 * 60_000;

const LINK_RE =
  /(?:https?:\/\/|www\.|[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.(?:com|cn|net|org|io|cc|gg|xyz|top|vip|shop|app|me|ly|co|tv|info|biz))(?:\/|\b)/i;

const normalizeLine = (raw: string) => raw.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim();
const codePointLen = (s: string) => [...s].length;

export const CreateWishInput = z.object({
  text: z
    .string("Wish text is missing. Type a short wish and try again.")
    .transform(normalizeLine)
    .refine((s) => codePointLen(s) >= 1, "Wish text is empty. Type a short wish and try again.")
    .refine((s) => codePointLen(s) <= MAX_WISH_LEN, `Wish text is too long. Keep it within ${MAX_WISH_LEN} characters.`)
    .refine((s) => !LINK_RE.test(s), "Links are not allowed in wishes. Remove any web address and try again."),
  author: z
    .string("Signature must be text.")
    .optional()
    .default("")
    .transform(normalizeLine)
    .refine((s) => codePointLen(s) <= MAX_AUTHOR_LEN, `Signature is too long. Keep it within ${MAX_AUTHOR_LEN} characters.`)
    .refine((s) => !LINK_RE.test(s), "Links are not allowed in signatures. Use a short nickname instead."),
  stamp: z.enum(WISH_STAMPS, "Unknown wax seal. Pick one of the four seals and try again.").optional().default("star"),
});

export type CreateWishData = z.input<typeof CreateWishInput>;

export const StarWishInput = z.object({
  id: z.number().int().positive("Wish ID is not valid. Reload the page and try again."),
});

export const AdminWishPatchInput = z.object({
  id: z.number().int().positive("Wish ID is not valid."),
  action: z.enum(["hide", "unhide", "delete"]),
});

export function describeWishError(err: z.ZodError): string {
  return err.issues[0]?.message ?? "The wish could not be read. Check the text and try again.";
}

const toPublicWish = (row: typeof wishes.$inferSelect): PublicWish => ({
  id: row.id,
  text: row.text,
  author: row.author,
  stamp: row.stamp as WishStamp,
  stars: row.stars,
  createdAt: row.createdAt,
});

/** Hashes a client IP with a fixed domain salt so raw addresses are never stored in D1. */
export async function hashClientIp(ip: string): Promise<string> {
  const trimmed = ip.trim();
  if (!trimmed) return "";
  const bytes = new TextEncoder().encode(`glyph-wish-v1:${trimmed}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest).slice(0, 12), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Reads total visible wishes, newest visible wishes (or incremental `afterId`), and an optional deep-linked wish. */
export async function getWishBoard(
  d1: D1Database,
  opts: { limit?: number; afterId?: number; focusId?: number } = {},
): Promise<WishBoard> {
  const orm = drizzle(d1);
  const limit = Math.max(1, Math.min(opts.limit ?? 36, 60));

  const [totalRows, listRows, focusRows] = await Promise.all([
    orm.select({ n: count() }).from(wishes).where(eq(wishes.hidden, 0)),
    opts.afterId && opts.afterId > 0
      ? orm
          .select()
          .from(wishes)
          .where(and(eq(wishes.hidden, 0), gt(wishes.id, opts.afterId)))
          .orderBy(desc(wishes.id))
          .limit(limit)
      : orm.select().from(wishes).where(eq(wishes.hidden, 0)).orderBy(desc(wishes.id)).limit(limit),
    opts.focusId && opts.focusId > 0
      ? orm
          .select()
          .from(wishes)
          .where(and(eq(wishes.id, opts.focusId), eq(wishes.hidden, 0)))
          .limit(1)
      : Promise.resolve([]),
  ]);

  return {
    total: totalRows[0]?.n ?? 0,
    wishes: listRows.map(toPublicWish),
    focused: focusRows[0] ? toPublicWish(focusRows[0]) : null,
  };
}

export type CreateWishResult =
  | { ok: true; wish: PublicWish; total: number }
  | { ok: false; status: 400 | 429; error: string };

/** Validates, checks per-IP cooldown, inserts a wish, and returns the created wish with the updated total. */
export async function createWish(
  d1: D1Database,
  raw: CreateWishData,
  opts: { ipHash?: string; now?: number } = {},
): Promise<CreateWishResult> {
  const parsed = CreateWishInput.safeParse(raw);
  if (!parsed.success) {
    return { ok: false, status: 400, error: describeWishError(parsed.error) };
  }
  const data = parsed.data;
  const now = opts.now ?? Date.now();
  const ipHash = opts.ipHash ?? "";
  const orm = drizzle(d1);

  if (ipHash) {
    const recent = await orm
      .select({ text: wishes.text, createdAt: wishes.createdAt })
      .from(wishes)
      .where(and(eq(wishes.ipHash, ipHash), gt(wishes.createdAt, now - DUP_WINDOW_MS)));

    if (recent.some((r) => r.text === data.text)) {
      return {
        ok: false,
        status: 429,
        error: "That wish was just sent. Write a different wish or wait a few minutes.",
      };
    }
    const inMinute = recent.filter((r) => r.createdAt > now - RATE_WINDOW_MS).length;
    if (inMinute >= MAX_PER_MINUTE) {
      return {
        ok: false,
        status: 429,
        error: "Too many wishes sent in a minute. Wait a moment and try again.",
      };
    }
  }

  const inserted = await orm
    .insert(wishes)
    .values({
      text: data.text,
      author: data.author,
      stamp: data.stamp,
      stars: 0,
      hidden: 0,
      ipHash,
      createdAt: now,
    })
    .returning();

  const row = inserted[0]!;
  const totalRows = await orm.select({ n: count() }).from(wishes).where(eq(wishes.hidden, 0));
  return {
    ok: true,
    wish: toPublicWish(row),
    total: totalRows[0]?.n ?? 1,
  };
}

/** Atomically adds one starlight to a visible wish in a single SQL statement. */
export async function starWish(d1: D1Database, id: number): Promise<PublicWish | null> {
  const rows = await drizzle(d1)
    .update(wishes)
    .set({ stars: sql`${wishes.stars} + 1` })
    .where(and(eq(wishes.id, id), eq(wishes.hidden, 0)))
    .returning();
  return rows[0] ? toPublicWish(rows[0]) : null;
}

/** Lists recent wishes (including hidden ones) for /admin moderation. */
export async function listAdminWishes(d1: D1Database, limit = 120): Promise<AdminWish[]> {
  const rows = await drizzle(d1)
    .select()
    .from(wishes)
    .orderBy(desc(wishes.id))
    .limit(Math.max(1, Math.min(limit, 300)));
  return rows.map((r) => ({ ...toPublicWish(r), hidden: r.hidden === 1 }));
}

export async function setWishHidden(d1: D1Database, id: number, hidden: boolean): Promise<boolean> {
  const rows = await drizzle(d1)
    .update(wishes)
    .set({ hidden: hidden ? 1 : 0 })
    .where(eq(wishes.id, id))
    .returning({ id: wishes.id });
  return rows.length > 0;
}

export async function deleteWish(d1: D1Database, id: number): Promise<boolean> {
  const rows = await drizzle(d1).delete(wishes).where(eq(wishes.id, id)).returning({ id: wishes.id });
  return rows.length > 0;
}
