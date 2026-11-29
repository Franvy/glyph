import { useState } from "react";
import type { AdminWish } from "@/lib/wishes";

const STAMP_LABELS: Record<AdminWish["stamp"], string> = {
  cat: "CAT",
  star: "STAR",
  fish: "FISH",
  bell: "BELL",
};

const btn = "press border border-edge px-2 py-0.5 text-[12px] leading-5 text-dim hover:text-ink disabled:opacity-40";

export function AdminWishes({ initial }: { initial: AdminWish[] }) {
  const [items, setItems] = useState<AdminWish[]>(initial);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function act(id: number, action: "hide" | "unhide" | "delete") {
    setBusyId(id);
    setError(null);
    try {
      const res = await fetch("/api/admin/wishes", {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ id, action }),
      });
      const data = (await res.json().catch(() => null)) as { wishes?: AdminWish[]; error?: string } | null;
      if (!res.ok || !data?.wishes) {
        setError(data?.error ?? `Action failed (${res.status}). Reload /admin and try again.`);
        return;
      }
      setItems(data.wishes);
    } catch {
      setError("Network error. Check your connection and try again.");
    } finally {
      setBusyId(null);
    }
  }

  async function refresh() {
    setBusyId(-1);
    setError(null);
    try {
      const res = await fetch("/api/admin/wishes");
      const data = (await res.json().catch(() => null)) as { wishes?: AdminWish[]; error?: string } | null;
      if (res.ok && data?.wishes) setItems(data.wishes);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section id="wishes" aria-labelledby="wishes-heading" className="band">
      <div className="rail flex flex-col gap-3 p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <h2 id="wishes-heading" className="text-base leading-6 font-bold text-ink">
              Wish Tree Moderation
            </h2>
            <span className="border border-line px-1.5 text-[11px] leading-4 text-mute">
              {items.filter((w) => !w.hidden).length} visible / {items.length} total
            </span>
          </div>
          <div className="flex items-center gap-2">
            <a href="/wish" className="link text-xs text-dim">
              Open /wish ↗
            </a>
            <button type="button" className={btn} disabled={busyId !== null} onClick={() => void refresh()}>
              Refresh
            </button>
          </div>
        </div>

        {error && (
          <p role="alert" className="text-[12px] leading-4 text-[#f87171]">
            {error}
          </p>
        )}

        {items.length === 0 ? (
          <p className="border border-dashed border-edge p-3 text-xs text-mute">No wishes submitted yet.</p>
        ) : (
          <ul className="flex flex-col gap-1.5">
            {items.map((w) => (
              <li
                key={w.id}
                className={`flex flex-wrap items-center justify-between gap-2 border border-edge bg-card px-2.5 py-2 text-xs ${
                  w.hidden ? "opacity-55" : ""
                }`}
              >
                <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
                  <span className="text-mute">#{String(w.id).padStart(4, "0")}</span>
                  <span className="border border-line px-1 text-[10px] text-dim">{STAMP_LABELS[w.stamp]}</span>
                  {w.hidden && <span className="border border-[#f87171]/50 px-1 text-[10px] text-[#f87171]">HIDDEN</span>}
                  <span className="font-sans text-sm text-ink">{w.text}</span>
                  {w.author && <span className="text-dim">— {w.author}</span>}
                  <span className="text-mute">✦ {w.stars}</span>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    className={btn}
                    disabled={busyId === w.id}
                    onClick={() => void act(w.id, w.hidden ? "unhide" : "hide")}
                  >
                    {w.hidden ? "Unhide" : "Hide"}
                  </button>
                  <button
                    type="button"
                    className={`${btn} hover:text-[#f87171]`}
                    disabled={busyId === w.id}
                    onClick={() => void act(w.id, "delete")}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
