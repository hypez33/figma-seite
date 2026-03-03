import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0c0e18] via-[#0f1123] to-[#0a0a14]" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* Glass card CTA */}
          <div className="relative bg-white/[0.03] backdrop-blur-xl rounded-3xl p-8 md:p-16 border border-white/5 overflow-hidden">
            {/* Subtle glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[200px] h-[200px] bg-white/[0.02] rounded-full blur-[60px]" />

            <div className="text-center relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6"
              >
                <motion.div
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-1.5 h-1.5 rounded-full bg-emerald-400/60"
                />
                <span className="text-white/40 text-xs">Limited time offer</span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-3xl md:text-5xl text-white/90 mb-6 tracking-tight"
              >
                Ready to Transform
                <br />
                <span className="text-white/50">Your Business?</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-white/30 mb-10 max-w-xl mx-auto"
              >
                Join thousands of satisfied clients and start your journey to
                success today. No credit card required.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              >
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="group bg-white/10 backdrop-blur-md text-white/90 px-8 py-4 rounded-xl flex items-center gap-3 border border-white/15 hover:bg-white/15 hover:border-white/25 transition-all duration-300 shadow-lg shadow-black/20"
                >
                  Start Free Trial
                  <motion.div
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight className="w-5 h-5 text-white/60 group-hover:text-white/80 transition-colors" />
                  </motion.div>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-transparent border border-white/10 text-white/40 px-8 py-4 rounded-xl hover:bg-white/5 hover:text-white/60 hover:border-white/15 transition-all duration-300"
                >
                  Schedule Demo
                </motion.button>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="text-white/15 text-xs mt-8 flex flex-wrap items-center justify-center gap-4"
              >
                <span>No credit card required</span>
                <span className="w-1 h-1 rounded-full bg-white/10" />
                <span>14-day free trial</span>
                <span className="w-1 h-1 rounded-full bg-white/10" />
                <span>Cancel anytime</span>
              </motion.p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
