import type { APIRoute } from "astro";
import { z } from "astro/zod";
import { env } from "cloudflare:workers";
import { createWish, getWishBoard, hashClientIp } from "@/lib/wishes";

export const prerender = false; // reads and writes D1

const QueryInt = z.coerce.number().int().positive().optional();

const fail = (error: string, status: number) => Response.json({ error }, { status });

export const GET: APIRoute = async ({ url }) => {
  const afterParsed = QueryInt.safeParse(url.searchParams.get("after") || undefined);
  const focusParsed = QueryInt.safeParse(url.searchParams.get("focus") || undefined);
  if (!afterParsed.success || !focusParsed.success) {
    return fail("The query parameters are not valid. Reload /wish and try again.", 400);
  }
  const board = await getWishBoard(env.DB, {
    afterId: afterParsed.data,
    focusId: focusParsed.data,
  });
  return Response.json(board);
};

export const POST: APIRoute = async ({ request, url }) => {
  if (request.headers.get("origin") !== url.origin) {
    return fail("The request came from the wrong origin. Send your wish from /wish.", 403);
  }
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return fail("The request is not valid. Reload /wish and try again.", 415);
  }
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return fail("The request body is not valid JSON. Reload /wish and try again.", 400);
  }
  const rawIp = request.headers.get("cf-connecting-ip") ?? "";
  const ipHash = await hashClientIp(rawIp);
  const res = await createWish(env.DB, body as { text: string; author?: string; stamp?: "cat" | "star" | "fish" | "bell" }, { ipHash });
  if (!res.ok) return fail(res.error, res.status);
  return Response.json({ wish: res.wish, total: res.total }, { status: 201 });
};
