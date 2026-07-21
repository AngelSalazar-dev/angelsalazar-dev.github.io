"use client";

import { motion } from "framer-motion";
import { GraduationCap, Monitor, Award } from "lucide-react";
import Image from "next/image";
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

export default function Education() {
  const { lang } = useLanguage();

  const educationData: Record<string, { icon: React.ComponentType<{ className?: string }>; year: string; title: string; institution: string; desc: string }[]> = {
    es: [
      {
        icon: GraduationCap,
        year: "En curso — Egreso Junio 2027",
        title: "Ingeniería de Software",
        institution: "Universidad Virtual del Estado de Guanajuato (UVEG)",
        desc: "Formación académica sólida en desarrollo de software, algoritmos, bases de datos y diseño de sistemas. Mantengo un promedio sobresaliente del 97%, equilibrando la teoría con la práctica profesional.",
      },
      {
        icon: Award,
        year: "2026",
        title: "CS50: Introducción a la Computación",
        institution: "Harvard University",
        desc: "Curso riguroso que cubre pensamiento computacional, C, Python, SQL y fundamentos de desarrollo web. Base sólida en lógica de programación, gestión de recursos y estructuras de datos complejas.",
      },
      {
        icon: Monitor,
        year: "Certificado",
        title: "Certificación de Inglés",
        institution: "Centro de Lenguas Extranjeras (CELE)",
        desc: "Certificación formal que cubre gramática, comunicación profesional y comprensión de textos técnicos. Nivel avanzado con capacidad para colaborar en equipos internacionales.",
      },
    ],
    en: [
      {
        icon: GraduationCap,
        year: "In progress — Graduation June 2027",
        title: "Software Engineering",
        institution: "Virtual University of the State of Guanajuato (UVEG)",
        desc: "Solid academic training in software development, algorithms, databases and systems design. I maintain an outstanding 97% average, balancing theory with professional practice.",
      },
      {
        icon: Award,
        year: "2026",
        title: "CS50: Introduction to Computer Science",
        institution: "Harvard University",
        desc: "Rigorous course covering computational thinking, C, Python, SQL and web development fundamentals. Solid foundation in programming logic, resource management and complex data structures.",
      },
      {
        icon: Monitor,
        year: "Certified",
        title: "English Language Certification",
        institution: "Centro de Lenguas Extranjeras (CELE)",
        desc: "Formal certification covering grammar, professional communication and technical text comprehension. Advanced level with ability to collaborate in international teams.",
      },
    ],
    pt: [
      {
        icon: GraduationCap,
        year: "Em andamento — Formatura Junho 2027",
        title: "Engenharia de Software",
        institution: "Universidade Virtual do Estado de Guanajuato (UVEG)",
        desc: "Formação acadêmica sólida em desenvolvimento de software, algoritmos, bancos de dados e design de sistemas. Mantenho uma média excepcional de 97%, equilibrando teoria com prática profissional.",
      },
      {
        icon: Award,
        year: "2026",
        title: "CS50: Introdução à Ciência da Computação",
        institution: "Harvard University",
        desc: "Curso rigoroso cobrindo pensamento computacional, C, Python, SQL e fundamentos de desenvolvimento web. Base sólida em lógica de programação e estruturas de dados complexas.",
      },
      {
        icon: Monitor,
        year: "Certificado",
        title: "Certificação de Inglês",
        institution: "Centro de Línguas Estrangeiras (CELE)",
        desc: "Certificação formal cobrindo gramática, comunicação profissional e compreensão de textos técnicos. Nível avançado com capacidade de colaborar em equipes internacionais.",
      },
    ],
    fr: [
      {
        icon: GraduationCap,
        year: "En cours — Diplôme Juin 2027",
        title: "Génie Logiciel",
        institution: "Université Virtuelle de l'État de Guanajuato (UVEG)",
        desc: "Formation académique solide en développement logiciel, algorithmes, bases de données et conception de systèmes. Je maintiens une moyenne exceptionnelle de 97%, équilibrant théorie et pratique professionnelle.",
      },
      {
        icon: Award,
        year: "2026",
        title: "CS50: Introduction à l'Informatique",
        institution: "Université Harvard",
        desc: "Cours rigoureux couvrant la pensée computationnelle, C, Python, SQL et les fondamentaux du développement web. Base solide en logique de programmation et structures de données complexes.",
      },
      {
        icon: Monitor,
        year: "Certifié",
        title: "Certification d'Anglais",
        institution: "Centro de Lenguas Extranjeras (CELE)",
        desc: "Certification formelle couvrant la grammaire, la communication professionnelle et la compréhension de textes techniques. Niveau avancé avec capacité à collaborer dans des équipes internationales.",
      },
    ],
  };

  const items = educationData[lang] || educationData.es;

  return (
    <section id="education" className="py-32 px-6 bg-muted/20">
      <div className="max-w-4xl mx-auto">
        <FadeIn>
          <div className="mb-16">
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium mb-4">{t(lang, "education.label")}</p>
            <h2 className="text-4xl md:text-5xl font-light text-foreground" dangerouslySetInnerHTML={{
              __html: t(lang, "education.title").replace("<bold>", '<span class="font-bold">').replace("</bold>", "</span>")
            }} />
            <div className="h-px w-16 bg-gold/50 mt-6" />
          </div>
        </FadeIn>

        <div className="space-y-12 pl-8 border-l border-border">
          {items.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.1}>
              <div className="relative group">
                <div className="absolute -left-[41px] top-2 w-5 h-5 rounded-full border-2 border-gold bg-background" />
                
                <div className="mb-4">
                  <time className="text-xs uppercase tracking-[0.2em] text-gold font-medium">{item.year}</time>
                  <h3 className="text-lg font-normal text-foreground mt-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{item.institution}</p>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed font-light">{item.desc}</p>
                {item.icon === Award && (
                  <div className="mt-4 relative w-full max-w-md aspect-[1.4/1] overflow-hidden rounded border border-border hover-lift cursor-pointer" onClick={() => window.open("/certificados/cs50.jpeg", "_blank")}>
                    <Image
                      src="/certificados/cs50.jpeg"
                      alt="CS50 Harvard Certificate"
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
