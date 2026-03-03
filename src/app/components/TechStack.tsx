import { motion } from "motion/react";
import { Code2, Smartphone, Database, Cloud, Shield, Rocket } from "lucide-react";

const technologies = [
  { icon: Code2, name: "React" },
  { icon: Smartphone, name: "Mobile" },
  { icon: Database, name: "Database" },
  { icon: Cloud, name: "Cloud" },
  { icon: Shield, name: "Security" },
  { icon: Rocket, name: "Fast" },
];

export function TechStack() {
  return (
    <section className="py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a14] to-[#0c0e18]" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-white/20 text-sm mb-8 tracking-widest uppercase"
        >
          Powered by cutting-edge technology
        </motion.p>

        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
          {technologies.map((tech, index) => {
            const Icon = tech.icon;
            return (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -5, scale: 1.1 }}
                className="group flex flex-col items-center gap-3 cursor-pointer"
              >
                <div className="w-14 h-14 rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/5 flex items-center justify-center group-hover:bg-white/[0.08] group-hover:border-white/15 transition-all duration-300">
                  <Icon className="w-6 h-6 text-white/25 group-hover:text-white/60 transition-colors" />
                </div>
                <span className="text-xs text-white/20 group-hover:text-white/40 transition-colors">
                  {tech.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
