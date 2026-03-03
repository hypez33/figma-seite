import { useEffect, useMemo, useState } from "react";

const MOBILE_QUERY = "(max-width: 900px)";
const TOUCH_QUERY = "(pointer: coarse)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function readMatches(query: string): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia(query).matches;
}

function addMediaListener(mediaQuery: MediaQueryList, listener: () => void) {
  if (typeof mediaQuery.addEventListener === "function") {
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }

  mediaQuery.addListener(listener);
  return () => mediaQuery.removeListener(listener);
}

export function useAdaptiveUI() {
  const [isMobileViewport, setIsMobileViewport] = useState(() => readMatches(MOBILE_QUERY));
  const [isTouchPointer, setIsTouchPointer] = useState(() => readMatches(TOUCH_QUERY));
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    readMatches(REDUCED_MOTION_QUERY)
  );

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const mobileMedia = window.matchMedia(MOBILE_QUERY);
    const touchMedia = window.matchMedia(TOUCH_QUERY);
    const reducedMedia = window.matchMedia(REDUCED_MOTION_QUERY);

    const update = () => {
      setIsMobileViewport(mobileMedia.matches);
      setIsTouchPointer(touchMedia.matches);
      setPrefersReducedMotion(reducedMedia.matches);
    };

    update();
    const removeMobileListener = addMediaListener(mobileMedia, update);
    const removeTouchListener = addMediaListener(touchMedia, update);
    const removeReducedListener = addMediaListener(reducedMedia, update);

    window.addEventListener("orientationchange", update);
    return () => {
      removeMobileListener();
      removeTouchListener();
      removeReducedListener();
      window.removeEventListener("orientationchange", update);
    };
  }, []);

  return useMemo(() => {
    const isMobileLike = isMobileViewport || isTouchPointer;
    return {
      isMobileLike,
      isMobileViewport,
      isTouchPointer,
      prefersReducedMotion,
      allowHeavyEffects: !prefersReducedMotion && !isMobileLike,
    };
  }, [isMobileViewport, isTouchPointer, prefersReducedMotion]);
}
