"use client";

import { motion } from "framer-motion";
import { ExternalLinkIcon } from "lucide-react";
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

export default function Projects() {
  const { lang } = useLanguage();

  const projectsData: Record<string, { title: string; desc: string; tech: string[]; github: string; live: string; featured: boolean }[]> = {
    es: [
      {
        title: "Extensión Chrome - Pomodoro & Bloqueo",
        desc: "Extensión de productividad para Google Chrome que combina un temporizador Pomodoro con un bloqueador de sitios web. Proyecto final del curso CS50 de Harvard. Construido con JavaScript, HTML y CSS.",
        tech: ["JavaScript", "HTML5", "CSS3", "Web APIs"],
        github: "https://github.com/AngelSalazar-dev/Pomodoro-Timer---Chrome-Extension",
        live: "#",
        featured: true,
      },
      {
        title: "Ares-IA - Agente de IA Local",
        desc: "Agente de IA personal para PC configurado con Ollama. Automatización de flujos de trabajo mediante integración de APIs de modelos locales y en la nube.",
        tech: ["Python", "Ollama", "APIs", "CLI Tools"],
        github: "https://github.com/AngelSalazar-dev/Ares-IA",
        live: "https://project-8m8hr.vercel.app",
        featured: true,
      },
      {
        title: "NutriFlow",
        desc: "Plataforma web de gestión nutricional. Proyecto de práctica para aprender desarrollo web moderno.",
        tech: ["JavaScript", "HTML5", "CSS3"],
        github: "https://github.com/AngelSalazar-dev/NutriFlow_official",
        live: "https://nutriflow-official.vercel.app",
        featured: false,
      },
      {
        title: "Sitio Web Portafolio",
        desc: "Este mismo sitio — desarrollado como proyecto de aprendizaje para mostrar mis habilidades y proyectos en evolución.",
        tech: ["HTML5", "CSS3", "JavaScript"],
        github: "https://github.com/AngelSalazar-dev/angelsalazar-dev.github.io",
        live: "#",
        featured: false,
      },
    ],
    en: [
      {
        title: "Chrome Extension - Pomodoro & Blocker",
        desc: "Productivity extension for Google Chrome combining a Pomodoro timer with a website blocker. Final project for Harvard's CS50 course. Built with JavaScript, HTML and CSS.",
        tech: ["JavaScript", "HTML5", "CSS3", "Web APIs"],
        github: "https://github.com/AngelSalazar-dev/Pomodoro-Timer---Chrome-Extension",
        live: "#",
        featured: true,
      },
      {
        title: "Ares-IA - Local AI Agent",
        desc: "Personal AI agent for PC configured with Ollama. Workflow automation through local and cloud model API integrations.",
        tech: ["Python", "Ollama", "APIs", "CLI Tools"],
        github: "https://github.com/AngelSalazar-dev/Ares-IA",
        live: "https://project-8m8hr.vercel.app",
        featured: true,
      },
      {
        title: "NutriFlow",
        desc: "Web nutrition management platform. Practice project to learn modern web development.",
        tech: ["JavaScript", "HTML5", "CSS3"],
        github: "https://github.com/AngelSalazar-dev/NutriFlow_official",
        live: "https://nutriflow-official.vercel.app",
        featured: false,
      },
      {
        title: "Portfolio Website",
        desc: "This very site — developed as a learning project to showcase my skills and evolving projects.",
        tech: ["HTML5", "CSS3", "JavaScript"],
        github: "https://github.com/AngelSalazar-dev/angelsalazar-dev.github.io",
        live: "#",
        featured: false,
      },
    ],
    pt: [
      {
        title: "Extensão Chrome - Pomodoro & Bloqueio",
        desc: "Extensão de produtividade para Google Chrome que combina um temporizador Pomodoro com um bloqueador de sites. Projeto final do curso CS50 de Harvard. Construído com JavaScript, HTML e CSS.",
        tech: ["JavaScript", "HTML5", "CSS3", "Web APIs"],
        github: "https://github.com/AngelSalazar-dev/Pomodoro-Timer---Chrome-Extension",
        live: "#",
        featured: true,
      },
      {
        title: "Ares-IA - Agente de IA Local",
        desc: "Agente de IA pessoal para PC configurado com Ollama. Automação de fluxos de trabalho com APIs de modelos locais e na nuvem.",
        tech: ["Python", "Ollama", "APIs", "CLI Tools"],
        github: "https://github.com/AngelSalazar-dev/Ares-IA",
        live: "https://project-8m8hr.vercel.app",
        featured: true,
      },
      {
        title: "NutriFlow",
        desc: "Plataforma web de gestão nutricional. Projeto de prática para aprender desenvolvimento web moderno.",
        tech: ["JavaScript", "HTML5", "CSS3"],
        github: "https://github.com/AngelSalazar-dev/NutriFlow_official",
        live: "https://nutriflow-official.vercel.app",
        featured: false,
      },
      {
        title: "Site Portfólio",
        desc: "Este mesmo site — desenvolvido como projeto de aprendizado para mostrar minhas habilidades e projetos em evolução.",
        tech: ["HTML5", "CSS3", "JavaScript"],
        github: "https://github.com/AngelSalazar-dev/angelsalazar-dev.github.io",
        live: "#",
        featured: false,
      },
    ],
    fr: [
      {
        title: "Extension Chrome - Pomodoro & Blocage",
        desc: "Extension de productivité pour Google Chrome combinant un minuteur Pomodoro avec un bloqueur de sites web. Projet final du cours CS50 de Harvard. Construit avec JavaScript, HTML et CSS.",
        tech: ["JavaScript", "HTML5", "CSS3", "Web APIs"],
        github: "https://github.com/AngelSalazar-dev/Pomodoro-Timer---Chrome-Extension",
        live: "#",
        featured: true,
      },
      {
        title: "Ares-IA - Agent IA Local",
        desc: "Agent IA personnel pour PC configuré avec Ollama. Automatisation des flux de travail via des API de modèles locaux et cloud.",
        tech: ["Python", "Ollama", "APIs", "CLI Tools"],
        github: "https://github.com/AngelSalazar-dev/Ares-IA",
        live: "https://project-8m8hr.vercel.app",
        featured: true,
      },
      {
        title: "NutriFlow",
        desc: "Plateforme web de gestion nutritionnelle. Projet pratique pour apprendre le développement web moderne.",
        tech: ["JavaScript", "HTML5", "CSS3"],
        github: "https://github.com/AngelSalazar-dev/NutriFlow_official",
        live: "https://nutriflow-official.vercel.app",
        featured: false,
      },
      {
        title: "Site Portfolio",
        desc: "Ce site même — développé comme projet d'apprentissage pour montrer mes compétences et projets en évolution.",
        tech: ["HTML5", "CSS3", "JavaScript"],
        github: "https://github.com/AngelSalazar-dev/angelsalazar-dev.github.io",
        live: "#",
        featured: false,
      },
    ],
  };

  const projects = projectsData[lang] || projectsData.es;

  return (
    <section id="projects" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="mb-16">
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-medium mb-4">{t(lang, "projects.label")}</p>
            <h2 className="text-4xl md:text-5xl font-light text-foreground" dangerouslySetInnerHTML={{
              __html: t(lang, "projects.title").replace("<bold>", '<span class="font-bold">').replace("</bold>", "</span>")
            }} />
            <div className="h-px w-16 bg-gold/50 mt-6" />
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <FadeIn key={project.title} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                className="group p-8 border border-border bg-card hover:border-gold/30 transition-all duration-500 hover-lift"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <h3 className="text-lg font-normal text-foreground mb-2 group-hover:text-gold transition-colors duration-300">
                      {project.title}
                    </h3>
                    {project.featured && (
                      <span className="text-[10px] uppercase tracking-[0.2em] text-gold font-medium">{t(lang, "projects.featured")}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 hover:bg-muted transition-colors duration-300"
                      aria-label="GitHub"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.28 1.15-.28 2.35 0 3.5-.73 1.02-1.08 2.25-1 3.5 0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                    </a>
                    {project.live !== "#" && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 hover:bg-muted transition-colors duration-300"
                        aria-label="Live Demo"
                      >
                        <ExternalLinkIcon className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed mb-8 text-sm font-light">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-2 pt-6 border-t border-border">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] px-3 py-1 border border-border text-muted-foreground uppercase tracking-wider"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
