import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import { AdminWishPatchInput, deleteWish, describeWishError, listAdminWishes, setWishHidden } from "@/lib/wishes";

export const prerender = false; // reads and writes D1. src/middleware.ts checks Access first.

const fail = (error: string, status: number) => Response.json({ error }, { status });

export const GET: APIRoute = async () => Response.json({ wishes: await listAdminWishes(env.DB) });

export const PATCH: APIRoute = async ({ request, url }) => {
  if (request.headers.get("origin") !== url.origin) {
    return fail("The request came from the wrong origin. Moderate wishes from /admin.", 403);
  }
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return fail("The request is not valid. Reload /admin and try again.", 415);
  }
  const parsed = AdminWishPatchInput.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return fail(describeWishError(parsed.error), 400);
  const { id, action } = parsed.data;
  const ok = action === "delete" ? await deleteWish(env.DB, id) : await setWishHidden(env.DB, id, action === "hide");
  if (!ok) return fail("That wish no longer exists. Refresh /admin.", 404);
  return Response.json({ wishes: await listAdminWishes(env.DB) });
};
