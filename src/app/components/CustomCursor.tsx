import { motion, useSpring } from "motion/react";
import { useEffect, useMemo, useState } from "react";

const INTERACTIVE_SELECTOR =
  "a, button, [role='button'], summary, input, textarea, select, label, [data-cursor='interactive']";

export function CustomCursor() {
  const [isEnabled, setIsEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const dotX = useSpring(-100, { stiffness: 650, damping: 42, mass: 0.2 });
  const dotY = useSpring(-100, { stiffness: 650, damping: 42, mass: 0.2 });
  const ringX = useSpring(-100, { stiffness: 260, damping: 30, mass: 0.45 });
  const ringY = useSpring(-100, { stiffness: 260, damping: 30, mass: 0.45 });

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const pointerQuery = window.matchMedia("(pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateAvailability = () => {
      setIsEnabled(pointerQuery.matches && !motionQuery.matches);
    };

    updateAvailability();
    pointerQuery.addEventListener("change", updateAvailability);
    motionQuery.addEventListener("change", updateAvailability);

    return () => {
      pointerQuery.removeEventListener("change", updateAvailability);
      motionQuery.removeEventListener("change", updateAvailability);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;

    if (!isEnabled) {
      root.classList.remove("custom-cursor");
      return;
    }

    root.classList.add("custom-cursor");

    const handleMouseMove = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const onInteractiveTarget = Boolean(target?.closest(INTERACTIVE_SELECTOR));

      setIsInteractive(onInteractiveTarget);
      setIsVisible(true);

      dotX.set(event.clientX);
      dotY.set(event.clientY);
      ringX.set(event.clientX);
      ringY.set(event.clientY);
    };

    const handleEnter = () => setIsVisible(true);
    const handleLeave = () => {
      setIsVisible(false);
      setIsPressed(false);
    };
    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseenter", handleEnter);
    document.addEventListener("mouseleave", handleLeave);
    window.addEventListener("blur", handleLeave);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      root.classList.remove("custom-cursor");
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseenter", handleEnter);
      document.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("blur", handleLeave);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [dotX, dotY, isEnabled, ringX, ringY]);

  const ringSize = useMemo(() => {
    if (isPressed) {
      return isInteractive ? 34 : 26;
    }

    return isInteractive ? 54 : 34;
  }, [isInteractive, isPressed]);

  const glowSize = useMemo(() => (isInteractive ? 120 : 84), [isInteractive]);

  if (!isEnabled) {
    return null;
  }

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[128] rounded-full bg-white/20 blur-3xl mix-blend-difference"
        animate={{ width: glowSize, height: glowSize }}
        transition={{ type: "spring", stiffness: 260, damping: 30, mass: 0.5 }}
        style={{
          x: ringX,
          y: ringY,
          opacity: isVisible ? (isInteractive ? 0.35 : 0.18) : 0,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[130] w-2.5 h-2.5 rounded-full bg-white/90 mix-blend-difference"
        style={{
          x: dotX,
          y: dotY,
          opacity: isVisible ? 1 : 0,
          scale: isPressed ? 0.8 : 1,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[129] rounded-full border border-white/40 mix-blend-difference"
        animate={{ width: ringSize, height: ringSize }}
        transition={{ type: "spring", stiffness: 380, damping: 28, mass: 0.35 }}
        style={{
          x: ringX,
          y: ringY,
          opacity: isVisible ? 1 : 0,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />
    </>
  );
}
