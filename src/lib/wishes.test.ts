import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { db, proxy } from "../../test/cf-env";
import {
  AdminWishPatchInput,
  CreateWishInput,
  createWish,
  deleteWish,
  getWishBoard,
  hashClientIp,
  listAdminWishes,
  StarWishInput,
  setWishHidden,
  starWish,
} from "./wishes";

afterAll(() => proxy.dispose());

beforeEach(async () => {
  await db.prepare("DELETE FROM wishes").run();
});

describe("wishes board and D1 constraints", () => {
  it("starts empty", async () => {
    expect(await getWishBoard(db)).toEqual({
      total: 0,
      wishes: [],
      focused: null,
    });
  });

  it("creates wishes, normalizes whitespace, and lists newest first", async () => {
    const r1 = await createWish(
      db,
      { text: "  平安喜乐，\n万事胜意  ", author: "  阿狸 ", stamp: "cat" },
      { ipHash: "ip-a", now: 1_700_000_001_000 },
    );
    expect(r1.ok).toBe(true);
    if (!r1.ok) return;
    expect(r1.wish).toMatchObject({
      text: "平安喜乐， 万事胜意",
      author: "阿狸",
      stamp: "cat",
      stars: 0,
      createdAt: 1_700_000_001_000,
    });
    expect(r1.total).toBe(1);

    const r2 = await createWish(
      db,
      { text: "Snow falls softly tonight", stamp: "bell" },
      { ipHash: "ip-b", now: 1_700_000_002_000 },
    );
    expect(r2.ok).toBe(true);
    if (!r2.ok) return;
    expect(r2.wish.author).toBe("");
    expect(r2.total).toBe(2);

    const board = await getWishBoard(db);
    expect(board.total).toBe(2);
    expect(board.wishes.map((w) => w.id)).toEqual([r2.wish.id, r1.wish.id]);
    // Public rows never leak ipHash or hidden.
    expect("ipHash" in board.wishes[0]!).toBe(false);
  });

  it("fetches incremental wishes via afterId and deep-linked focused wish even outside limit", async () => {
    const ids: number[] = [];
    for (let i = 1; i <= 5; i++) {
      const res = await createWish(
        db,
        { text: `Wish number ${i}`, stamp: "star" },
        { ipHash: `ip-${i}`, now: 1_700_000_000_000 + i * 1000 },
      );
      if (res.ok) ids.push(res.wish.id);
    }

    const page = await getWishBoard(db, { limit: 2, focusId: ids[0] });
    expect(page.total).toBe(5);
    expect(page.wishes).toHaveLength(2);
    expect(page.focused?.id).toBe(ids[0]);
    expect(page.focused?.text).toBe("Wish number 1");

    const delta = await getWishBoard(db, { afterId: ids[2] });
    expect(delta.wishes.map((w) => w.id)).toEqual([ids[4], ids[3]]);
  });

  it("increments starlight atomically without losing concurrent clicks", async () => {
    const created = await createWish(db, { text: "Keep warm all winter", stamp: "fish" }, { now: 1_700_000_010_000 });
    expect(created.ok).toBe(true);
    if (!created.ok) return;

    await Promise.all(Array.from({ length: 20 }, () => starWish(db, created.wish.id)));
    const after = await starWish(db, created.wish.id);
    expect(after?.stars).toBe(21);
  });

  it("rate-limits bursts from the same IP hash and blocks rapid duplicates", async () => {
    const now = 1_700_000_100_000;
    const dup1 = await createWish(db, { text: "Same wish", stamp: "star" }, { ipHash: "same-ip", now });
    expect(dup1.ok).toBe(true);
    const dup2 = await createWish(db, { text: "Same wish", stamp: "star" }, { ipHash: "same-ip", now: now + 5_000 });
    expect(dup2.ok).toBe(false);
    if (!dup2.ok) expect(dup2.status).toBe(429);

    expect((await createWish(db, { text: "Second wish", stamp: "cat" }, { ipHash: "same-ip", now: now + 10_000 })).ok).toBe(true);
    expect((await createWish(db, { text: "Third wish", stamp: "bell" }, { ipHash: "same-ip", now: now + 20_000 })).ok).toBe(true);
    const fourth = await createWish(db, { text: "Fourth in a minute", stamp: "fish" }, { ipHash: "same-ip", now: now + 30_000 });
    expect(fourth.ok).toBe(false);
    if (!fourth.ok) expect(fourth.status).toBe(429);

    // After the 60s window passes, the visitor can wish again.
    const later = await createWish(db, { text: "After cooldown", stamp: "fish" }, { ipHash: "same-ip", now: now + 65_000 });
    expect(later.ok).toBe(true);
  });

  it("lets /admin hide, unhide, and delete wishes, hiding them from public views and stars", async () => {
    const created = await createWish(db, { text: "Quiet wish", author: "Mei", stamp: "cat" }, { now: 1_700_000_200_000 });
    expect(created.ok).toBe(true);
    if (!created.ok) return;

    await setWishHidden(db, created.wish.id, true);
    const hiddenBoard = await getWishBoard(db, { focusId: created.wish.id });
    expect(hiddenBoard.total).toBe(0);
    expect(hiddenBoard.wishes).toEqual([]);
    expect(hiddenBoard.focused).toBeNull();
    expect(await starWish(db, created.wish.id)).toBeNull();

    const adminRows = await listAdminWishes(db);
    expect(adminRows).toHaveLength(1);
    expect(adminRows[0]?.hidden).toBe(true);

    await setWishHidden(db, created.wish.id, false);
    expect((await getWishBoard(db)).total).toBe(1);

    expect(await deleteWish(db, created.wish.id)).toBe(true);
    expect(await listAdminWishes(db)).toEqual([]);
  });

  it("enforces CHECK constraints inside SQLite itself", async () => {
    await expect(
      db.prepare("INSERT INTO wishes (text, author, stamp, stars, hidden, ip_hash, created_at) VALUES ('', '', 'star', 0, 0, '', 1)").run(),
    ).rejects.toThrow(/CHECK/);
    await expect(
      db.prepare("INSERT INTO wishes (text, author, stamp, stars, hidden, ip_hash, created_at) VALUES ('hi', '', 'dragon', 0, 0, '', 1)").run(),
    ).rejects.toThrow(/CHECK/);
    await expect(
      db.prepare("INSERT INTO wishes (text, author, stamp, stars, hidden, ip_hash, created_at) VALUES ('hi', '', 'star', -1, 0, '', 1)").run(),
    ).rejects.toThrow(/CHECK/);
    await expect(
      db.prepare("INSERT INTO wishes (text, author, stamp, stars, hidden, ip_hash, created_at) VALUES ('hi', '', 'star', 0, 2, '', 1)").run(),
    ).rejects.toThrow(/CHECK/);
  });
});

describe("wish input validation and IP hashing", () => {
  it("accepts clean wishes in Chinese or English and rejects links or overlong text", () => {
    expect(CreateWishInput.parse({ text: "希望明年顺利上岸！" })).toEqual({
      text: "希望明年顺利上岸！",
      author: "",
      stamp: "star",
    });

    for (const bad of [
      null,
      {},
      { text: "   " },
      { text: "x".repeat(61) },
      { text: "Visit https://spam.example now" },
      { text: "cheap bags at www.shop.com" },
      { text: "join promo.vip today" },
      { text: "valid", author: "a".repeat(17) },
      { text: "valid", author: "http://bad.cn" },
      { text: "valid", stamp: "rocket" },
    ]) {
      expect(CreateWishInput.safeParse(bad).success, JSON.stringify(bad)).toBe(false);
    }

    expect(StarWishInput.safeParse({ id: 12 }).success).toBe(true);
    expect(StarWishInput.safeParse({ id: 0 }).success).toBe(false);
    expect(AdminWishPatchInput.safeParse({ id: 3, action: "hide" }).success).toBe(true);
    expect(AdminWishPatchInput.safeParse({ id: 3, action: "drop" }).success).toBe(false);
  });

  it("hashes client IPs deterministically without storing raw addresses", async () => {
    expect(await hashClientIp("")).toBe("");
    const h1 = await hashClientIp("203.0.113.42");
    const h2 = await hashClientIp("203.0.113.42");
    expect(h1).toBe(h2);
    expect(h1).toMatch(/^[0-9a-f]{24}$/);
    expect(h1).not.toContain("203.0.113.42");
  });
});
