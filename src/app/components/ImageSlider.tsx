import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { motion, useScroll, useTransform } from "motion/react";
import { useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useAdaptiveUI } from "../hooks/useAdaptiveUI";

const slides = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1695067439031-f59068994fae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBidWlsZGluZ3xlbnwxfHx8fDE3NzI0NzUxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Modern Architecture",
    description: "Building the future with innovative designs",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1599580546666-c26f15e00933?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBnbGFzcyUyMG9mZmljZSUyMGJ1aWxkaW5nJTIwbmlnaHR8ZW58MXx8fHwxNzcyNDg5NjEwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Glass & Light",
    description: "Where transparency meets elegance",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1758873269276-9518d0cb4a0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHRlYW0lMjBtZWV0aW5nfGVufDF8fHx8MTc3MjQ4NjUzMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Team Collaboration",
    description: "Together we achieve more",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1760978631939-32968f2e1813?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwdGVjaG5vbG9neSUyMGFic3RyYWN0JTIwZGFya3xlbnwxfHx8fDE3NzI0OTcwMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Technology Innovation",
    description: "Powering tomorrow's solutions",
  },
];

export function ImageSlider() {
  const { allowHeavyEffects, isMobileLike } = useAdaptiveUI();
  const sectionRef = useRef<HTMLElement>(null);
  const sliderRef = useRef<Slider>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const settings = useMemo(
    () => ({
      dots: false,
      infinite: true,
      speed: isMobileLike ? 520 : 800,
      slidesToShow: 1,
      slidesToScroll: 1,
      swipeToSlide: true,
      touchThreshold: 10,
      autoplay: !isMobileLike,
      autoplaySpeed: 5000,
      fade: !isMobileLike,
      lazyLoad: "ondemand" as const,
      adaptiveHeight: isMobileLike,
      cssEase: "cubic-bezier(0.87, 0, 0.13, 1)",
      beforeChange: (_: number, next: number) => setCurrentSlide(next),
    }),
    [isMobileLike]
  );

  return (
    <section id="showcase" ref={sectionRef} className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a14] via-[#0c0e18] to-[#0a0a14]" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="mb-4 text-white/90">Our Showcase</h2>
          <p className="text-white/30 max-w-2xl mx-auto">
            Explore the possibilities we create for our clients
          </p>
        </motion.div>

        <motion.div
          style={allowHeavyEffects ? { scale, opacity } : undefined}
          className="max-w-5xl mx-auto relative"
        >
          {/* Glass frame around slider */}
          <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02] backdrop-blur-sm shadow-2xl shadow-black/30">
            <Slider ref={sliderRef} {...settings}>
              {slides.map((slide) => (
                <div key={slide.id} className="relative">
                  <div className="relative h-[300px] sm:h-[500px] md:h-[550px]">
                    <img
                      src={slide.image}
                      alt={slide.title}
                      loading={slide.id === 1 ? "eager" : "lazy"}
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 md:p-12">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                      >
                        <div className="inline-block px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white/60 text-xs mb-3">
                          Featured Project
                        </div>
                        <h3 className="text-2xl md:text-3xl text-white mb-2">{slide.title}</h3>
                        <p className="text-white/50">{slide.description}</p>
                      </motion.div>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>

          {/* Custom navigation */}
          <div className="flex items-center justify-between mt-6">
            <div className="flex gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => sliderRef.current?.slickGoTo(i)}
                  className={`h-1 rounded-full transition-all duration-500 ${
                    i === currentSlide
                      ? "w-8 bg-white/60"
                      : "w-4 bg-white/15 hover:bg-white/25"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => sliderRef.current?.slickPrev()}
                className="w-10 h-10 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white/70 transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => sliderRef.current?.slickNext()}
                className="w-10 h-10 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white/70 transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
