import { useEffect, useRef } from "react";
import { mountMeiqiuRoamer } from "./meiqiu-roam-engine";

/** Transparent page overlay that lets the single Meiqiu roam between the garden banner and footer. */
export function MeiqiuRoamer({ railSlide = true }: { railSlide?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return mountMeiqiuRoamer(el, { railSlide });
  }, [railSlide]);

  return (
    <div
      ref={ref}
      className="mq-roam"
      data-testid="meiqiu-roamer"
      data-rail-slide={String(railSlide)}
      aria-hidden="true"
    />
  );
}
