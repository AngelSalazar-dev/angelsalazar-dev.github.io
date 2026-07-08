"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Palette, PenTool, Headphones, BookOpen } from "lucide-react";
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

const hobbyItems = [
  { key: "art", icon: Palette, images: ["/certificados/pintura.png"] },
  { key: "drawing", icon: PenTool, images: ["/certificados/dibujo.png"] },
  { key: "music", icon: Headphones, images: [] },
  { key: "learning", icon: BookOpen, images: [] },
];

export default function Hobbies() {
  const { lang } = useLanguage();

  return (
    <section id="hobbies" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="mb-16">
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium mb-4">
              {t(lang, "hobbies.label")}
            </p>
            <h2
              className="text-4xl md:text-5xl font-light text-foreground"
              dangerouslySetInnerHTML={{
                __html: t(lang, "hobbies.title").replace("<bold>", '<span class="font-bold">').replace("</bold>", "</span>"),
              }}
            />
            <div className="h-px w-16 bg-gold/50 mt-6" />
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="text-muted-foreground text-lg leading-relaxed font-light max-w-3xl mb-16">
            {t(lang, "hobbies.desc")}
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {hobbyItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <FadeIn key={item.key} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="group bg-card border border-border rounded p-8 hover-lift"
                >
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-gold" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-normal text-foreground mb-2">
                        {t(lang, `hobbies.${item.key}`)}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed font-light">
                        {t(lang, `hobbies.${item.key}_desc`)}
                      </p>
                      {item.images.length > 0 && (
                        <div className="mt-4 grid grid-cols-2 gap-3">
                          {item.images.map((src) => (
                            <div
                              key={src}
                              className="relative aspect-[4/3] rounded overflow-hidden border border-border group/image"
                            >
                              <Image
                                src={src}
                                alt={t(lang, `hobbies.${item.key}`)}
                                fill
                                className="object-cover transition-transform duration-500 group-hover/image:scale-105"
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
