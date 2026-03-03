import { motion } from "motion/react";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Twitter,
  Linkedin,
} from "lucide-react";
import { useState } from "react";

const socialLinks = [
  { id: 1, icon: Twitter, href: "#", label: "Twitter" },
  { id: 2, icon: Linkedin, href: "#", label: "LinkedIn" },
  { id: 3, icon: Github, href: "#", label: "GitHub" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <footer className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[#08080f]" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="py-12 border-b border-white/5"
        >
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-white/90 mb-2">Stay Updated</h3>
            <p className="text-white/25 text-sm mb-6">
              Subscribe to our newsletter for the latest updates
            </p>
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-4 py-3 rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/5 text-white/80 placeholder-white/15 focus:outline-none focus:border-white/15 transition-all text-sm"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 text-white/70 hover:bg-white/15 hover:text-white/90 transition-all text-sm"
              >
                {subscribed ? "Subscribed!" : "Subscribe"}
              </motion.button>
            </form>
          </div>
        </motion.div>

        {/* Footer Content */}
        <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-white/80 text-xl mb-4">
              <span className="text-white/40">{"<"}</span>
              Innovate
              <span className="text-white/40">{" />"}</span>
            </div>
            <p className="text-white/20 text-sm leading-relaxed mb-6">
              We're passionate about creating exceptional digital experiences
              that transform businesses.
            </p>
            <div className="flex gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.id}
                    href={social.href}
                    aria-label={social.label}
                    whileHover={{ y: -3, scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/5 flex items-center justify-center text-white/25 hover:bg-white/[0.08] hover:border-white/10 hover:text-white/60 transition-all"
                  >
                    <Icon className="w-4 h-4" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="mb-4 text-white/50 text-sm tracking-widest uppercase">
              Company
            </h4>
            <ul className="space-y-3">
              {["About Us", "Careers", "Press", "Blog", "Partners"].map(
                (item) => (
                  <li key={item}>
                    <motion.a
                      whileHover={{ x: 4 }}
                      href="#"
                      className="text-white/20 hover:text-white/50 transition-colors text-sm inline-block"
                    >
                      {item}
                    </motion.a>
                  </li>
                )
              )}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="mb-4 text-white/50 text-sm tracking-widest uppercase">
              Resources
            </h4>
            <ul className="space-y-3">
              {[
                "Documentation",
                "Help Center",
                "API",
                "Community",
                "Status",
              ].map((item) => (
                <li key={item}>
                  <motion.a
                    whileHover={{ x: 4 }}
                    href="#"
                    className="text-white/20 hover:text-white/50 transition-colors text-sm inline-block"
                  >
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="mb-4 text-white/50 text-sm tracking-widest uppercase">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 group">
                <Mail className="w-4 h-4 mt-0.5 text-white/15 group-hover:text-white/40 transition-colors" />
                <a
                  href="mailto:hello@innovate.dev"
                  className="text-white/20 hover:text-white/50 transition-colors text-sm"
                >
                  hello@innovate.dev
                </a>
              </li>
              <li className="flex items-start gap-3 group">
                <Phone className="w-4 h-4 mt-0.5 text-white/15 group-hover:text-white/40 transition-colors" />
                <a
                  href="tel:+15551234567"
                  className="text-white/20 hover:text-white/50 transition-colors text-sm"
                >
                  +1 (555) 123-4567
                </a>
              </li>
              <li className="flex items-start gap-3 group">
                <MapPin className="w-4 h-4 mt-0.5 text-white/15 group-hover:text-white/40 transition-colors" />
                <span className="text-white/20 text-sm">
                  123 Innovation St, Tech City
                </span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-white/5 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-white/15 text-xs"
        >
          <p>&copy; 2026 Innovate. All rights reserved.</p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
              (item) => (
                <motion.a
                  key={item}
                  whileHover={{ scale: 1.05 }}
                  href="#"
                  className="hover:text-white/30 transition-colors"
                >
                  {item}
                </motion.a>
              )
            )}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
