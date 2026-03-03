import { motion, useInView } from "motion/react";
import { TrendingUp, Users, Award, Globe } from "lucide-react";
import { useRef, useState, useEffect } from "react";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

const stats = [
  {
    id: 1,
    icon: Users,
    value: 10000,
    suffix: "+",
    label: "Happy Clients",
  },
  {
    id: 2,
    icon: Globe,
    value: 50,
    suffix: "+",
    label: "Countries Worldwide",
  },
  {
    id: 3,
    icon: Award,
    value: 100,
    suffix: "+",
    label: "Awards Won",
  },
  {
    id: 4,
    icon: TrendingUp,
    value: 99,
    suffix: "%",
    label: "Success Rate",
  },
];

export function Stats() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a14] via-[#0d0f1a] to-[#0a0a14]" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="mb-4 text-white/90">Our Impact in Numbers</h2>
          <p className="text-white/30 max-w-2xl mx-auto">
            Proven results that speak for themselves
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group bg-white/[0.03] backdrop-blur-md rounded-2xl p-6 md:p-8 text-center border border-white/5 hover:bg-white/[0.06] hover:border-white/10 transition-all duration-300 cursor-pointer"
              >
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="w-14 h-14 mx-auto mb-4 bg-white/5 rounded-xl flex items-center justify-center border border-white/5 group-hover:bg-white/10 group-hover:border-white/10 transition-all"
                >
                  <Icon className="w-7 h-7 text-white/50 group-hover:text-white/70 transition-colors" />
                </motion.div>
                <h3 className="text-3xl md:text-4xl text-white/90 mb-2 tabular-nums">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </h3>
                <p className="text-white/30 text-sm">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
