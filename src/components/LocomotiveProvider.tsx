 "use client";

import { useEffect } from "react";

export default function LocomotiveProvider() {
  useEffect(() => {
    let instance: { destroy?: () => void } | undefined;
    let cancelled = false;

    const init = async () => {
      try {
        const module = await import("locomotive-scroll");
        if (cancelled) return;
        const LocomotiveScroll = module.default;
        instance = new LocomotiveScroll({
          el: document.querySelector("[data-scroll-container]") as HTMLElement,
          smooth: true,
          multiplier: 0.85,
          smartphone: { smooth: false },
          tablet: { smooth: false },
        });
      } catch (error) {
        console.warn("Locomotive Scroll could not initialize; native scrolling remains available.", error);
      }
    };

    init();
    return () => {
      cancelled = true;
      instance?.destroy?.();
    };
  }, []);

  return null;
}
