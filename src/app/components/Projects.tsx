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

  // Links/stack shared by every language; only title and desc are translated.
  const base = [
    { tech: ["Next.js", "TypeScript", "LLM API", "Vercel"], github: "https://github.com/AngelSalazar-dev/NutriFlow_official", live: "https://nutriflow-official.vercel.app", featured: true },
    { tech: ["TypeScript", "Full-stack", "AI assistant", "i18n"], github: "https://github.com/AngelSalazar-dev/ServiceTrack", live: "https://servicetrack-web.vercel.app", featured: true },
    { tech: ["Python", "Ollama", "Docker", "CI/CD"], github: "https://github.com/AngelSalazar-dev/Ares-IA", live: "#", featured: false },
    { tech: ["Web design", "AI automation", "EN/ES"], github: "", live: "https://westmarkstudios.com", featured: false },
    { tech: ["JavaScript", "HTML5", "CSS3", "Chrome APIs"], github: "https://github.com/AngelSalazar-dev/Pomodoro-Timer---Chrome-Extension", live: "#", featured: false },
  ];
  const text: Record<string, [string, string][]> = {
    es: [
      ["NutriFlow — Plataforma de nutrición con IA", "Coach de IA con un LLM y cuotas de uso por plan para controlar el costo de la API. Tres planes de suscripción (Free, Elite, Maximum) con funciones por plan y un panel de progreso."],
      ["ServiceTrack — Registro de actividades con IA", "App full-stack con registro e inicio de sesión, vista de calendario y reportes mensuales con gráficas semanales. Interfaz bilingüe (inglés/español) y asistente de IA integrado."],
      ["Ares-IA — Agente de IA local", "Agente de IA personal para PC que automatiza flujos de trabajo combinando modelos locales (Ollama) con APIs de modelos en la nube. Contenedor Docker y pipeline de CI/CD."],
      ["Westmark Studios — Estudio de web y automatización con IA", "Estudio que fundé en 2026 para pequeños negocios de Tijuana y San Diego. Aún sin clientes: diseñé el sitio bilingüe, los paquetes de servicio con precios en MXN y USD, y un sitio demo."],
      ["Extensión Chrome — Pomodoro y bloqueo", "Temporizador Pomodoro con bloqueador de sitios web. Proyecto final del curso CS50 de Harvard."],
    ],
    en: [
      ["NutriFlow — AI nutrition platform", "LLM-powered AI coach with per-plan usage quotas to control API costs. Three subscription tiers (Free, Elite, Maximum) with feature gating and a progress dashboard."],
      ["ServiceTrack — Activity tracker with AI", "Full-stack app with sign-up and login, calendar view, and monthly reports with weekly charts. Bilingual (English/Spanish) interface and an integrated AI assistant."],
      ["Ares-IA — Local AI agent", "Personal AI agent for PC that automates workflows by combining local models (Ollama) with cloud model APIs. Docker container and CI/CD pipeline."],
      ["Westmark Studios — Web & AI automation studio", "A studio I founded in 2026 for small businesses in Tijuana and San Diego. Pre-revenue: I built the bilingual site, service plans priced in MXN and USD, and a demo client site."],
      ["Chrome Extension — Pomodoro & Blocker", "Pomodoro timer combined with a website blocker. Final project for Harvard's CS50 course."],
    ],
    pt: [
      ["NutriFlow — Plataforma de nutrição com IA", "Coach de IA com LLM e cotas de uso por plano para controlar o custo da API. Três planos de assinatura (Free, Elite, Maximum) com recursos por plano e painel de progresso."],
      ["ServiceTrack — Registro de atividades com IA", "App full-stack com cadastro e login, calendário e relatórios mensais com gráficos semanais. Interface bilíngue (inglês/espanhol) e assistente de IA integrado."],
      ["Ares-IA — Agente de IA local", "Agente de IA pessoal para PC que automatiza fluxos de trabalho combinando modelos locais (Ollama) com APIs na nuvem. Docker e pipeline de CI/CD."],
      ["Westmark Studios — Estúdio de web e automação com IA", "Estúdio que fundei em 2026 para pequenos negócios em Tijuana e San Diego. Ainda sem clientes: criei o site bilíngue, planos com preços em MXN e USD e um site demo."],
      ["Extensão Chrome — Pomodoro e bloqueio", "Temporizador Pomodoro com bloqueador de sites. Projeto final do curso CS50 de Harvard."],
    ],
    fr: [
      ["NutriFlow — Plateforme de nutrition avec IA", "Coach IA basé sur un LLM avec quotas d'usage par forfait pour maîtriser le coût de l'API. Trois abonnements (Free, Elite, Maximum) et un tableau de bord de progression."],
      ["ServiceTrack — Suivi d'activités avec IA", "Application full-stack avec inscription et connexion, calendrier et rapports mensuels avec graphiques hebdomadaires. Interface bilingue (anglais/espagnol) et assistant IA intégré."],
      ["Ares-IA — Agent IA local", "Agent IA personnel pour PC qui automatise des flux de travail en combinant des modèles locaux (Ollama) et des API cloud. Docker et pipeline CI/CD."],
      ["Westmark Studios — Studio web et automatisation IA", "Studio fondé en 2026 pour les petites entreprises de Tijuana et San Diego. Pas encore de clients : site bilingue, offres tarifées en MXN et USD, et un site de démonstration."],
      ["Extension Chrome — Pomodoro et blocage", "Minuteur Pomodoro combiné à un bloqueur de sites. Projet final du cours CS50 de Harvard."],
    ],
  };
  const projects = (text[lang] || text.es).map(([title, desc], i) => ({ ...base[i], title, desc }));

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
                    {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 hover:bg-muted transition-colors duration-300"
                      aria-label="GitHub"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.28 1.15-.28 2.35 0 3.5-.73 1.02-1.08 2.25-1 3.5 0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                    </a>
                    )}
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
