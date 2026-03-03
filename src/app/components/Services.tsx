import { motion } from "motion/react";
import { Code, Palette, Megaphone, LineChart, Shield, Cloud } from "lucide-react";
import { useState } from "react";

const services = [
  {
    id: 1,
    icon: Code,
    title: "Web Development",
    description: "Custom web applications built with the latest technologies",
    features: ["React & Next.js", "TypeScript", "API Integration", "Responsive Design"],
  },
  {
    id: 2,
    icon: Palette,
    title: "UI/UX Design",
    description: "Beautiful, intuitive designs that users love",
    features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
  },
  {
    id: 3,
    icon: Megaphone,
    title: "Digital Marketing",
    description: "Strategic campaigns that drive real results",
    features: ["SEO Optimization", "Content Strategy", "Social Media", "Email Marketing"],
  },
  {
    id: 4,
    icon: LineChart,
    title: "Analytics & Insights",
    description: "Data-driven decisions for better outcomes",
    features: ["Performance Tracking", "A/B Testing", "User Behavior", "Reports"],
  },
  {
    id: 5,
    icon: Shield,
    title: "Security Solutions",
    description: "Enterprise-grade security for your peace of mind",
    features: ["SSL Certificates", "Data Encryption", "Compliance", "Monitoring"],
  },
  {
    id: 6,
    icon: Cloud,
    title: "Cloud Services",
    description: "Scalable infrastructure that grows with you",
    features: ["AWS/Azure", "Auto-scaling", "Backup Solutions", "Migration"],
  },
];

export function Services() {
  const [activeService, setActiveService] = useState<number | null>(null);

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a14] via-[#0c0e18] to-[#0a0a14]" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4 text-white/90">Our Services</h2>
          <p className="text-white/30 max-w-2xl mx-auto">
            Comprehensive solutions to meet all your digital needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isActive = activeService === service.id;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                onHoverStart={() => setActiveService(service.id)}
                onHoverEnd={() => setActiveService(null)}
                className="group"
              >
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                  className={`relative bg-white/[0.03] backdrop-blur-md rounded-2xl p-6 border transition-all duration-300 h-full ${
                    isActive
                      ? "bg-white/[0.06] border-white/15"
                      : "border-white/5 hover:border-white/10"
                  }`}
                >
                  <motion.div
                    animate={{
                      scale: isActive ? 1.05 : 1,
                    }}
                    transition={{ duration: 0.3 }}
                    className="w-14 h-14 bg-white/5 rounded-xl flex items-center justify-center mb-5 border border-white/5 group-hover:bg-white/10 group-hover:border-white/10 transition-all"
                  >
                    <Icon className="w-7 h-7 text-white/40 group-hover:text-white/70 transition-colors" />
                  </motion.div>

                  <h3 className="text-white/90 mb-2">{service.title}</h3>
                  <p className="text-white/30 text-sm mb-4">{service.description}</p>

                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                      height: isActive ? "auto" : 0,
                      opacity: isActive ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <ul className="space-y-2 mb-4 pt-2 border-t border-white/5">
                      {service.features.map((feature, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: isActive ? 1 : 0, x: isActive ? 0 : -10 }}
                          transition={{ delay: i * 0.05 }}
                          className="flex items-center gap-2 text-sm text-white/40"
                        >
                          <div className="w-1 h-1 rounded-full bg-white/30" />
                          {feature}
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="mt-2 text-sm text-white/40 hover:text-white/70 transition-colors flex items-center gap-2 group/btn"
                  >
                    Learn More
                    <span className="group-hover/btn:translate-x-1 transition-transform">&rarr;</span>
                  </motion.button>

                  {/* Subtle corner glow on hover */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-white/[0.02] rounded-tr-2xl rounded-bl-[100px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
