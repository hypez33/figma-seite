import { motion, useScroll, useTransform } from "motion/react";
import { Zap, Shield, Users, Sparkles } from "lucide-react";
import { useRef, useState } from "react";

const features = [
  {
    id: 1,
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Experience blazing fast performance that keeps you ahead of the competition",
    metric: "<50ms",
    metricLabel: "Response Time",
  },
  {
    id: 2,
    icon: Shield,
    title: "Secure & Reliable",
    description:
      "Enterprise-grade security to protect your valuable data and operations",
    metric: "99.9%",
    metricLabel: "Uptime",
  },
  {
    id: 3,
    icon: Users,
    title: "Team Focused",
    description:
      "Collaborative tools designed to bring your team together seamlessly",
    metric: "∞",
    metricLabel: "Team Members",
  },
  {
    id: 4,
    icon: Sparkles,
    title: "Innovation First",
    description:
      "Cutting-edge features that push the boundaries of what's possible",
    metric: "24/7",
    metricLabel: "Support",
  },
];

export function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="py-20 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a14] via-[#0c0e18] to-[#0a0a14]" />

      {/* Parallax background elements */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute top-20 right-20 w-64 h-64 bg-white/[0.01] rounded-full blur-[100px]"
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4 text-white/90">Why Choose Us</h2>
          <p className="text-white/30 max-w-2xl mx-auto">
            Discover the features that make us stand out from the crowd
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isHovered = hoveredId === feature.id;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onHoverStart={() => setHoveredId(feature.id)}
                onHoverEnd={() => setHoveredId(null)}
                whileHover={{ y: -8 }}
                className="group bg-white/[0.03] backdrop-blur-md p-6 md:p-8 rounded-2xl border border-white/5 hover:bg-white/[0.06] hover:border-white/15 transition-all duration-300 cursor-pointer"
              >
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 border border-white/5 group-hover:bg-white/10 group-hover:border-white/10 transition-all">
                  <Icon className="w-6 h-6 text-white/40 group-hover:text-white/70 transition-colors" />
                </div>
                <h3 className="mb-3 text-white/90">{feature.title}</h3>
                <p className="text-white/30 text-sm mb-6">{feature.description}</p>

                {/* Metric display */}
                <motion.div
                  animate={{ opacity: isHovered ? 1 : 0.5 }}
                  className="pt-4 border-t border-white/5"
                >
                  <span className="text-2xl text-white/70">{feature.metric}</span>
                  <span className="block text-xs text-white/25 mt-1">
                    {feature.metricLabel}
                  </span>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
