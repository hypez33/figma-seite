import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useAdaptiveUI } from "../hooks/useAdaptiveUI";

export function Background() {
  const { allowHeavyEffects, isMobileLike } = useAdaptiveUI();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!allowHeavyEffects) {
      setMousePos({ x: 0, y: 0 });
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }

      rafRef.current = window.requestAnimationFrame(() => {
        setMousePos({
          x: (e.clientX / window.innerWidth - 0.5) * 30,
          y: (e.clientY / window.innerHeight - 0.5) * 30,
        });
      });
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [allowHeavyEffects]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#0a0a14]">
      {/* Subtle grain texture */}
      <div className="absolute inset-0 opacity-[0.025] bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E')] mix-blend-overlay" />

      {/* Interactive mouse-following glow */}
      <motion.div
        animate={{
          x: allowHeavyEffects ? mousePos.x : 0,
          y: allowHeavyEffects ? mousePos.y : 0,
        }}
        transition={{ type: "spring", damping: 30, stiffness: 100 }}
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ${
          isMobileLike
            ? "w-[78vw] h-[78vw] bg-slate-700/8 blur-[72px]"
            : "w-[60vw] h-[60vw] bg-slate-700/10 blur-[120px]"
        }`}
      />

      {allowHeavyEffects ? (
        <>
          <motion.div
            animate={{ x: [0, 80, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
            transition={{
              duration: 25,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
            className="absolute -top-[10%] -left-[10%] w-[45vw] h-[45vw] bg-slate-600/8 rounded-full blur-[120px]"
          />
          <motion.div
            animate={{ x: [0, -70, 0], y: [0, 80, 0], scale: [1, 1.1, 1] }}
            transition={{
              duration: 30,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
              delay: 3,
            }}
            className="absolute top-[5%] -right-[10%] w-[40vw] h-[40vw] bg-cyan-900/10 rounded-full blur-[130px]"
          />
          <motion.div
            animate={{ x: [0, 60, -40, 0], y: [0, -30, 40, 0], scale: [1, 1.2, 0.9, 1] }}
            transition={{
              duration: 35,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
              delay: 8,
            }}
            className="absolute top-[40%] left-[30%] w-[35vw] h-[35vw] bg-indigo-900/8 rounded-full blur-[140px]"
          />
          <motion.div
            animate={{ x: [0, 120, 0], y: [0, -40, 0], scale: [1, 1.2, 1] }}
            transition={{
              duration: 28,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
              delay: 5,
            }}
            className="absolute -bottom-[10%] -left-[10%] w-[50vw] h-[50vw] bg-slate-800/10 rounded-full blur-[130px]"
          />
          <motion.div
            animate={{ x: [0, -40, 0], y: [0, -80, 0], scale: [1, 1.15, 1] }}
            transition={{
              duration: 22,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
              delay: 2,
            }}
            className="absolute -bottom-[15%] -right-[10%] w-[45vw] h-[45vw] bg-blue-950/10 rounded-full blur-[120px]"
          />
        </>
      ) : (
        <>
          <div className="absolute -top-[18%] -left-[18%] w-[84vw] h-[84vw] bg-slate-600/8 rounded-full blur-[80px]" />
          <motion.div
            animate={{ opacity: [0.12, 0.2, 0.12] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-[20%] -right-[25%] w-[90vw] h-[90vw] bg-blue-950/8 rounded-full blur-[90px]"
          />
        </>
      )}

      {/* Grid overlay for depth */}
      <div
        className={`absolute inset-0 ${isMobileLike ? "opacity-[0.015]" : "opacity-[0.02]"}`}
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: isMobileLike ? "80px 80px" : "60px 60px",
        }}
      />
    </div>
  );
}
