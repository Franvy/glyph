import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import { describeWishError, StarWishInput, starWish } from "@/lib/wishes";

export const prerender = false; // reads and writes D1

const fail = (error: string, status: number) => Response.json({ error }, { status });

export const POST: APIRoute = async ({ request, url }) => {
  if (request.headers.get("origin") !== url.origin) {
    return fail("The request came from the wrong origin. Open /wish and try again.", 403);
  }
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return fail("The request is not valid. Reload /wish and try again.", 415);
  }
  const parsed = StarWishInput.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return fail(describeWishError(parsed.error), 400);
  const updated = await starWish(env.DB, parsed.data.id);
  if (!updated) return fail("That wish was not found. Reload /wish to refresh the sky.", 404);
  return Response.json({ wish: updated });
};
