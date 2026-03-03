import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { X, ZoomIn, ArrowLeft, ArrowRight } from "lucide-react";
import { useAdaptiveUI } from "../hooks/useAdaptiveUI";

const galleryImages = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1600257729950-13a634d32697?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbnMlMjBsYW5kc2NhcGUlMjBuYXR1cmV8ZW58MXx8fHwxNzcyNDk1MTkyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Natural Beauty",
    description: "Breathtaking mountain landscapes",
    category: "Nature",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1695067439031-f59068994fae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBidWlsZGluZ3xlbnwxfHx8fDE3NzI0NzUxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Urban Design",
    description: "Modern architectural excellence",
    category: "Architecture",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1599206896158-17641638f5b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwd29ya3NwYWNlJTIwZGFyayUyMGFlc3RoZXRpY3xlbnwxfHx8fDE3NzI0OTcwMjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Minimal Workspace",
    description: "Clean and productive environments",
    category: "Workspace",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1719167140397-c83fd38b98c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXJvcmElMjBib3JlYWxpcyUyMG5pZ2h0JTIwc2t5fGVufDF8fHx8MTc3MjQ0MDM4NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Northern Lights",
    description: "Nature's greatest light show",
    category: "Nature",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1762278804941-27ff5cba5a2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRpZ2l0YWwlMjBuZXR3b3JrJTIwZGFyayUyMGJsdWV8ZW58MXx8fHwxNzcyNDk3MDI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Digital Network",
    description: "Connected digital worlds",
    category: "Technology",
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1599580546666-c26f15e00933?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBnbGFzcyUyMG9mZmljZSUyMGJ1aWxkaW5nJTIwbmlnaHR8ZW58MXx8fHwxNzcyNDg5NjEwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Glass Towers",
    description: "Reflections of innovation",
    category: "Architecture",
  },
];

export function Gallery() {
  const { allowHeavyEffects, isMobileLike } = useAdaptiveUI();
  const [selectedImage, setSelectedImage] =
    useState<(typeof galleryImages)[0] | null>(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const categories = ["All", ...new Set(galleryImages.map((i) => i.category))];
  const filtered =
    activeFilter === "All"
      ? galleryImages
      : galleryImages.filter((i) => i.category === activeFilter);

  const selectedIndex = selectedImage
    ? filtered.findIndex((i) => i.id === selectedImage.id)
    : -1;

  const navigateLightbox = (dir: number) => {
    if (selectedIndex === -1) return;
    const next = (selectedIndex + dir + filtered.length) % filtered.length;
    setSelectedImage(filtered[next]);
  };

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="py-20 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a14] via-[#0d0f1a] to-[#0a0a14]" />

      <motion.div
        style={allowHeavyEffects ? { y } : undefined}
        className="absolute top-0 right-0 w-96 h-96 bg-white/[0.01] rounded-full blur-[100px]"
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="mb-4 text-white/90">Gallery</h2>
          <p className="text-white/30 max-w-2xl mx-auto">
            A glimpse into our world of creativity and excellence
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={isMobileLike ? undefined : { scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-lg text-sm transition-all duration-300 ${
                activeFilter === cat
                  ? "bg-white/10 text-white/90 border border-white/15 backdrop-blur-md"
                  : "bg-transparent text-white/30 border border-transparent hover:text-white/50"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          layout={allowHeavyEffects}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => (
              <motion.div
                key={item.id}
                layout={allowHeavyEffects}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: allowHeavyEffects ? 0.4 : 0.25, delay: allowHeavyEffects ? index * 0.05 : 0 }}
                whileHover={isMobileLike ? undefined : { y: -5 }}
                onClick={() => setSelectedImage(item)}
                className="relative h-64 sm:h-72 rounded-2xl overflow-hidden cursor-pointer group border border-white/5 hover:border-white/15 transition-all duration-300"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Glass overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
                  <div className="hidden md:block absolute inset-0 backdrop-blur-[2px]" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="flex items-end justify-between">
                      <div>
                        <span className="text-white/40 text-xs mb-1 block">
                          {item.category}
                        </span>
                        <p className="text-white/90">{item.title}</p>
                        <p className="text-sm text-white/40">{item.description}</p>
                      </div>
                      {allowHeavyEffects ? (
                        <motion.div
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center"
                        >
                          <ZoomIn className="w-5 h-5 text-white/70" />
                        </motion.div>
                      ) : (
                        <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center">
                          <ZoomIn className="w-5 h-5 text-white/70" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
          >
            {/* Close */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white/50 bg-white/5 backdrop-blur-md p-3 rounded-xl border border-white/10 hover:bg-white/10 hover:text-white/70 transition-all z-10"
            >
              <X className="w-5 h-5" />
            </motion.button>

            {/* Navigation arrows */}
            {filtered.length > 1 && (
              <>
                <motion.button
                  whileHover={isMobileLike ? undefined : { scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => navigateLightbox(-1)}
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-white/50 bg-white/5 backdrop-blur-md p-3 rounded-xl border border-white/10 hover:bg-white/10 hover:text-white/70 transition-all z-10"
                >
                  <ArrowLeft className="w-5 h-5" />
                </motion.button>
                <motion.button
                  whileHover={isMobileLike ? undefined : { scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => navigateLightbox(1)}
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-white/50 bg-white/5 backdrop-blur-md p-3 rounded-xl border border-white/10 hover:bg-white/10 hover:text-white/70 transition-all z-10"
                >
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </>
            )}

            <motion.div
              key={selectedImage.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", duration: 0.5 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full cursor-default"
            >
              <div className="rounded-2xl overflow-hidden border border-white/10">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="w-full h-auto max-h-[75vh] object-contain bg-black"
                />
              </div>
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="mt-4 flex items-center justify-between"
              >
                <div>
                  <span className="text-white/30 text-xs">
                    {selectedImage.category}
                  </span>
                  <h3 className="text-white/90">{selectedImage.title}</h3>
                  <p className="text-white/30 text-sm">
                    {selectedImage.description}
                  </p>
                </div>
                <span className="text-white/20 text-sm">
                  {selectedIndex + 1} / {filtered.length}
                </span>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
