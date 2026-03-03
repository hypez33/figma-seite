import { motion } from "motion/react";
import { Check, Sparkles } from "lucide-react";
import { useState } from "react";

const plans = [
  {
    id: 1,
    name: "Starter",
    price: "29",
    description: "Perfect for individuals and small projects",
    features: [
      "Up to 5 projects",
      "Basic support",
      "5GB storage",
      "Community access",
      "Basic analytics",
    ],
    popular: false,
  },
  {
    id: 2,
    name: "Professional",
    price: "79",
    description: "Best for growing businesses and teams",
    features: [
      "Unlimited projects",
      "Priority support",
      "50GB storage",
      "Advanced analytics",
      "Custom integrations",
      "Team collaboration",
    ],
    popular: true,
  },
  {
    id: 3,
    name: "Enterprise",
    price: "199",
    description: "For large organizations with custom needs",
    features: [
      "Everything in Pro",
      "24/7 dedicated support",
      "Unlimited storage",
      "Custom solutions",
      "API access",
      "Advanced security",
      "SLA guarantee",
    ],
    popular: false,
  },
];

export function Pricing() {
  const [hoveredPlan, setHoveredPlan] = useState<number | null>(null);
  const [isAnnual, setIsAnnual] = useState(false);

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
          <h2 className="mb-4 text-white/90">Choose Your Plan</h2>
          <p className="text-white/30 max-w-2xl mx-auto mb-8">
            Flexible pricing that grows with your needs
          </p>

          {/* Billing toggle */}
          <div className="inline-flex items-center gap-3 bg-white/[0.03] backdrop-blur-md rounded-xl p-1 border border-white/5">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-4 py-2 rounded-lg text-sm transition-all duration-300 ${
                !isAnnual
                  ? "bg-white/10 text-white/90 border border-white/10"
                  : "text-white/30 border border-transparent"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-4 py-2 rounded-lg text-sm transition-all duration-300 flex items-center gap-2 ${
                isAnnual
                  ? "bg-white/10 text-white/90 border border-white/10"
                  : "text-white/30 border border-transparent"
              }`}
            >
              Annual
              <span className="text-xs text-emerald-400/70">Save 20%</span>
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto">
          {plans.map((plan, index) => {
            const price = isAnnual
              ? Math.round(parseInt(plan.price) * 0.8)
              : parseInt(plan.price);

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                onHoverStart={() => setHoveredPlan(plan.id)}
                onHoverEnd={() => setHoveredPlan(null)}
                className={`relative bg-white/[0.03] backdrop-blur-md rounded-2xl p-6 md:p-8 border transition-all duration-300 ${
                  plan.popular
                    ? "border-white/15 bg-white/[0.06] md:scale-105"
                    : "border-white/5 hover:border-white/15 hover:bg-white/[0.06]"
                }`}
              >
                {plan.popular && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute -top-3 left-1/2 -translate-x-1/2"
                  >
                    <span className="bg-white/10 backdrop-blur-md text-white/70 px-4 py-1 rounded-full text-xs flex items-center gap-2 border border-white/15">
                      <Sparkles className="w-3 h-3" />
                      Most Popular
                    </span>
                  </motion.div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-white/90 mb-2">{plan.name}</h3>
                  <p className="text-white/25 text-sm mb-4">
                    {plan.description}
                  </p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-white/20 text-lg">$</span>
                    <motion.span
                      key={price}
                      initial={{ y: -10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      className="text-4xl text-white/90 tabular-nums"
                    >
                      {price}
                    </motion.span>
                    <span className="text-white/25 text-sm">/mo</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-3 rounded-xl text-sm mb-6 transition-all duration-300 ${
                    plan.popular
                      ? "bg-white/15 backdrop-blur-md text-white/90 border border-white/15 hover:bg-white/20"
                      : "bg-white/5 backdrop-blur-md text-white/60 border border-white/5 hover:bg-white/10 hover:text-white/80"
                  }`}
                >
                  Get Started
                </motion.button>

                <ul className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.1 + i * 0.05,
                      }}
                      className="flex items-start gap-3"
                    >
                      <motion.div
                        animate={{
                          scale:
                            hoveredPlan === plan.id ? [1, 1.15, 1] : 1,
                        }}
                        transition={{ duration: 0.3, delay: i * 0.03 }}
                      >
                        <Check className="w-4 h-4 text-emerald-400/50 flex-shrink-0 mt-0.5" />
                      </motion.div>
                      <span className="text-white/35 text-sm">{feature}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
