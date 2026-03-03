import { motion } from "motion/react";
import { useEffect, useState } from "react";

export function Background() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 30,
        y: (e.clientY / window.innerHeight - 0.5) * 30,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#0a0a14]">
      {/* Subtle grain texture */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E')] mix-blend-overlay" />

      {/* Interactive mouse-following glow */}
      <motion.div
        animate={{
          x: mousePos.x,
          y: mousePos.y,
        }}
        transition={{ type: "spring", damping: 30, stiffness: 100 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-slate-700/10 rounded-full blur-[120px]"
      />

      {/* Blob 1 - Top Left - muted cool blue */}
      <motion.div
        animate={{
          x: [0, 80, 0],
          y: [0, 40, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
        className="absolute -top-[10%] -left-[10%] w-[45vw] h-[45vw] bg-slate-600/8 rounded-full blur-[120px]"
      />

      {/* Blob 2 - Top Right - subtle teal */}
      <motion.div
        animate={{
          x: [0, -70, 0],
          y: [0, 80, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
          delay: 3,
        }}
        className="absolute top-[5%] -right-[10%] w-[40vw] h-[40vw] bg-cyan-900/10 rounded-full blur-[130px]"
      />

      {/* Blob 3 - Center - very subtle warm accent */}
      <motion.div
        animate={{
          x: [0, 60, -40, 0],
          y: [0, -30, 40, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
          delay: 8,
        }}
        className="absolute top-[40%] left-[30%] w-[35vw] h-[35vw] bg-indigo-900/8 rounded-full blur-[140px]"
      />

      {/* Blob 4 - Bottom Left */}
      <motion.div
        animate={{
          x: [0, 120, 0],
          y: [0, -40, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
          delay: 5,
        }}
        className="absolute -bottom-[10%] -left-[10%] w-[50vw] h-[50vw] bg-slate-800/10 rounded-full blur-[130px]"
      />

      {/* Blob 5 - Bottom Right */}
      <motion.div
        animate={{
          x: [0, -40, 0],
          y: [0, -80, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute -bottom-[15%] -right-[10%] w-[45vw] h-[45vw] bg-blue-950/10 rounded-full blur-[120px]"
      />

      {/* Grid overlay for depth */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
    </div>
  );
}
