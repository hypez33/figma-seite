import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";
import { useState } from "react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "CEO, TechStart",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    content:
      "Working with this team has been an absolute game-changer for our business. Their expertise and dedication are unmatched.",
    rating: 5,
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Founder, InnovateCo",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    content:
      "The level of professionalism and attention to detail exceeded all our expectations. Highly recommended!",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Marketing Director, BrandFlow",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
    content:
      "They transformed our vision into reality with incredible precision and creativity. Outstanding work!",
    rating: 5,
  },
  {
    id: 4,
    name: "David Kim",
    role: "CTO, DataSync",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
    content:
      "Exceptional service and results. They truly understand what modern businesses need to succeed.",
    rating: 5,
  },
];

export function Testimonials() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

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
          <h2 className="mb-4 text-white/90">What Our Clients Say</h2>
          <p className="text-white/30 max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied clients
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              onHoverStart={() => setHoveredCard(testimonial.id)}
              onHoverEnd={() => setHoveredCard(null)}
              className="group bg-white/[0.03] backdrop-blur-md rounded-2xl p-6 border border-white/5 hover:bg-white/[0.06] hover:border-white/15 transition-all duration-300 relative"
            >
              {/* Quote icon */}
              <motion.div
                animate={{
                  scale: hoveredCard === testimonial.id ? 1.1 : 1,
                  opacity: hoveredCard === testimonial.id ? 0.15 : 0.05,
                }}
                className="absolute top-4 right-4"
              >
                <Quote className="w-10 h-10 text-white" />
              </motion.div>

              <div className="flex items-center gap-3 mb-4">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-xl object-cover border border-white/10"
                />
                <div>
                  <h4 className="text-white/80 text-sm">{testimonial.name}</h4>
                  <p className="text-xs text-white/30">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.3,
                      delay: index * 0.1 + i * 0.08,
                    }}
                  >
                    <Star className="w-4 h-4 fill-amber-400/60 text-amber-400/60" />
                  </motion.div>
                ))}
              </div>

              <p className="text-white/30 text-sm leading-relaxed">
                {testimonial.content}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
