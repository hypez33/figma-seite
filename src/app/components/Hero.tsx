import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Play, ChevronDown, MousePointer } from "lucide-react";
import { useRef, useState, useEffect, useMemo } from "react";
import { useAdaptiveUI } from "../hooks/useAdaptiveUI";

export function Hero() {
  const { allowHeavyEffects, isMobileLike } = useAdaptiveUI();
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);
  const rafRef = useRef<number | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, allowHeavyEffects ? 200 : 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.62, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, allowHeavyEffects ? 1.1 : 1.03]);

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
        if (!sectionRef.current) return;
        const rect = sectionRef.current.getBoundingClientRect();
        setMousePos({
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
          y: ((e.clientY - rect.top) / rect.height - 0.5) * 20,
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

  const particleCount = allowHeavyEffects ? 30 : isMobileLike ? 7 : 12;

  const particles = useMemo(
    () =>
      Array.from({ length: particleCount }).map((_, i) => ({
        id: i,
        startX: Math.random() * 100,
        startY: Math.random() * 100,
        size: Math.random() * 2 + 1,
        duration: 4 + Math.random() * 4,
        delay: Math.random() * 3,
      })),
    [particleCount]
  );

  const scrollToNext = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden"
    >
      {/* Gradient background - muted and elegant */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a14] via-[#0f1123] to-[#0a0e1a]" />
      
      {/* Mouse-reactive glow */}
      <motion.div
        animate={{ x: mousePos.x * (allowHeavyEffects ? 3 : 0), y: mousePos.y * (allowHeavyEffects ? 3 : 0) }}
        transition={{ type: "spring", damping: 30, stiffness: 100 }}
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-500/5 rounded-full ${
          isMobileLike ? "w-[360px] h-[360px] blur-[60px]" : "w-[600px] h-[600px] blur-[100px]"
        }`}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-white/15"
            style={{
              left: `${p.startX}%`,
              top: `${p.startY}%`,
              width: p.size,
              height: p.size,
            }}
            animate={
              allowHeavyEffects
                ? {
                    y: [-20, 20, -20],
                    opacity: [0.1, 0.4, 0.1],
                  }
                : {
                    opacity: [0.08, 0.16, 0.08],
                  }
            }
            transition={
              allowHeavyEffects
                ? {
                    duration: p.duration,
                    repeat: Infinity,
                    delay: p.delay,
                    ease: "easeInOut",
                  }
                : {
                    duration: 6 + p.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
          />
        ))}
      </div>

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />

      <motion.div
        style={allowHeavyEffects ? { y, opacity, scale } : undefined}
        className="relative z-10 container mx-auto px-6 text-center"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: isMobileLike ? 1.2 : 2.3 }}
          className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 mb-6 sm:mb-8"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2.2, repeat: Infinity }}
            className="w-2 h-2 rounded-full bg-emerald-400/80"
          />
          <span className="text-white/50 text-sm">Now available worldwide</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: isMobileLike ? 1.3 : 2.4 }}
          className="mb-6 max-w-4xl mx-auto text-white/90"
        >
          <span className="block text-4xl md:text-6xl lg:text-7xl tracking-tight">
            Welcome to the Future
          </span>
          <span className="block text-4xl md:text-6xl lg:text-7xl tracking-tight mt-2">
            of{" "}
            <span className="bg-gradient-to-r from-white/90 via-white/60 to-white/40 bg-clip-text text-transparent">
              Innovation
            </span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: isMobileLike ? 1.45 : 2.6 }}
          className="text-base sm:text-lg md:text-xl mb-10 sm:mb-12 max-w-2xl mx-auto text-white/40"
        >
          Experience cutting-edge solutions that transform your vision into
          reality with elegance and precision
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: isMobileLike ? 1.6 : 2.8 }}
          className="flex gap-4 justify-center flex-wrap"
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            className="group relative bg-white/10 backdrop-blur-md text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl flex items-center gap-3 border border-white/15 hover:bg-white/15 hover:border-white/25 transition-all duration-300 shadow-lg shadow-black/20"
          >
            Get Started
            <motion.div animate={{ x: isHovered ? 5 : 0 }} transition={{ duration: 0.3 }}>
              <ArrowRight className="w-5 h-5 text-white/70 group-hover:text-white transition-colors" />
            </motion.div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="group bg-transparent border border-white/10 text-white/60 px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl hover:bg-white/5 hover:text-white/80 hover:border-white/20 transition-all duration-300 flex items-center gap-3"
          >
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-all">
              <Play className="w-3.5 h-3.5 ml-0.5" />
            </div>
            Watch Demo
          </motion.button>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: isMobileLike ? 1.85 : 3.2 }}
          className="mt-12 sm:mt-16 flex items-center justify-center gap-4 sm:gap-8 text-white/20 text-xs sm:text-sm"
        >
          <span>Trusted by 10K+ clients</span>
          <span className="w-1 h-1 rounded-full bg-white/20" />
          <span>50+ countries</span>
          <span className="w-1 h-1 rounded-full bg-white/20 hidden sm:block" />
          <span className="hidden sm:block">99% satisfaction</span>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: isMobileLike ? 2 : 3.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.button
          onClick={scrollToNext}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-white/20 hover:text-white/40 transition-colors"
        >
          <MousePointer className="w-4 h-4" />
          <ChevronDown className="w-5 h-5" />
        </motion.button>
      </motion.div>

      {/* Subtle corner accents */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-white/[0.02] to-transparent" />
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-white/[0.02] to-transparent" />
    </section>
  );
}
