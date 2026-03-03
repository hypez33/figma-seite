import { motion, useInView, useScroll, useSpring, useTransform } from "motion/react";
import { ReactNode, useRef } from "react";
import { useAdaptiveUI } from "../hooks/useAdaptiveUI";

type ParallaxSectionProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

function ParallaxMotionSection({
  children,
  className,
  strength = 32,
}: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "-12% 0px -18% 0px" });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const yBase = useTransform(scrollYProgress, [0, 0.5, 1], [strength, 0, -strength * 0.7]);
  const opacityBase = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.92, 1, 1, 0.92]);

  const y = useSpring(yBase, { stiffness: 120, damping: 24, mass: 0.4 });
  const opacity = useSpring(opacityBase, { stiffness: 130, damping: 26, mass: 0.45 });

  return (
    <motion.div
      ref={ref}
      style={{
        y,
        opacity: isInView ? opacity : 0.96,
      }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxSection(props: ParallaxSectionProps) {
  const { allowHeavyEffects } = useAdaptiveUI();

  if (!allowHeavyEffects) {
    return <div className={props.className}>{props.children}</div>;
  }

  return <ParallaxMotionSection {...props} />;
}
