"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { t } from "@/i18n/translations";

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

const certificates = [
  { key: "cs50", src: "/certificados/cs50.jpeg" },
  { key: "prepa", src: "/certificados/prepa.png" },
  { key: "pintura", src: "/certificados/pintura.png" },
  { key: "dibujo", src: "/certificados/dibujo.png" },
];

export default function Certificates() {
  const { lang } = useLanguage();
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section id="certificates" className="py-32 px-6 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="mb-16">
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium mb-4">
              {t(lang, "certificates.label")}
            </p>
            <h2
              className="text-4xl md:text-5xl font-light text-foreground"
              dangerouslySetInnerHTML={{
                __html: t(lang, "certificates.title").replace("<bold>", '<span class="font-bold">').replace("</bold>", "</span>"),
              }}
            />
            <div className="h-px w-16 bg-gold/50 mt-6" />
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certificates.map((cert, i) => (
            <FadeIn key={cert.key} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                className="group relative bg-card border border-border rounded overflow-hidden cursor-pointer hover-lift"
                onClick={() => setSelected(cert.src)}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={cert.src}
                    alt={t(lang, `certificates.${cert.key}`)}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                </div>
                <div className="p-5">
                  <h3 className="text-sm font-medium text-foreground mb-1">
                    {t(lang, `certificates.${cert.key}`)}
                  </h3>
                  <p className="text-xs text-gold font-medium mb-2">
                    {t(lang, `certificates.${cert.key}_inst`)}
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed font-light">
                    {t(lang, `certificates.${cert.key}_desc`)}
                  </p>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-6"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-3xl w-full max-h-[90vh] bg-card rounded overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="relative w-full max-h-[90vh] aspect-auto">
                <Image
                  src={selected}
                  alt="Certificate"
                  width={1200}
                  height={900}
                  className="object-contain w-full h-auto max-h-[85vh]"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
