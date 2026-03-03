import { motion } from "motion/react";
import { Lightbulb, Rocket, Target, CheckCircle } from "lucide-react";

const processSteps = [
  {
    id: 1,
    icon: Lightbulb,
    title: "Discover",
    description:
      "We start by understanding your vision, goals, and challenges to create a solid foundation.",
  },
  {
    id: 2,
    icon: Target,
    title: "Plan",
    description:
      "Strategic planning and roadmap creation to ensure we hit all your objectives.",
  },
  {
    id: 3,
    icon: Rocket,
    title: "Execute",
    description:
      "Bringing your project to life with cutting-edge technology and creative excellence.",
  },
  {
    id: 4,
    icon: CheckCircle,
    title: "Deliver",
    description:
      "Launch and continuous support to ensure your success and satisfaction.",
  },
];

export function Process() {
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
          <h2 className="mb-4 text-white/90">Our Process</h2>
          <p className="text-white/30 max-w-2xl mx-auto">
            A proven methodology that delivers exceptional results every time
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  whileHover={{ y: -5 }}
                  className="group relative bg-white/[0.03] backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/5 hover:bg-white/[0.06] hover:border-white/15 transition-all duration-300"
                >
                  {/* Step number */}
                  <div className="absolute top-4 right-4 text-5xl text-white/[0.03] select-none">
                    {String(step.id).padStart(2, "0")}
                  </div>

                  <div className="flex items-start gap-4">
                    <motion.div
                      whileHover={{ rotate: 5, scale: 1.05 }}
                      className="w-14 h-14 flex-shrink-0 bg-white/5 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/5 group-hover:bg-white/10 group-hover:border-white/10 transition-all"
                    >
                      <Icon className="w-7 h-7 text-white/40 group-hover:text-white/70 transition-colors" />
                    </motion.div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs text-white/20 tabular-nums">
                          Step {String(step.id).padStart(2, "0")}
                        </span>
                        <div className="h-px flex-1 bg-white/5" />
                      </div>
                      <h3 className="text-white/90 mb-2">{step.title}</h3>
                      <p className="text-white/30 text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Connection line for desktop */}
                  {index < processSteps.length - 1 && index % 2 === 0 && (
                    <div className="hidden md:block absolute -right-3 top-1/2 w-6 h-px bg-white/5" />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
