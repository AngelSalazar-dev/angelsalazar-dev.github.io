# Memoria del Proyecto — Portfolio

> **Instrucción:** Este archivo contiene el contexto y el historial del proyecto. **Debe actualizarse con cada cambio significativo** (nuevas secciones, cambios de estructura, decisiones técnicas, dependencias agregadas, etc.). Es responsabilidad de la IA mantenerlo al día.

---

## Contexto del proyecto

- **Propósito:** Portafolio web profesional de Ángel Salazar, desarrollador Full Stack.
- **Stack principal:** Next.js 16, TypeScript, Tailwind CSS v4, Framer Motion.
- **Idiomas:** Español, Inglés, Portugués, Francés (sistema de i18n manual con `LanguageContext`).
- **Tema:** Claro/Oscuro con acentos en dorado (`#d4af37`) sobre base neutra.
- **Tipografía:** Inter (variable font).
- **Despliegue:** Vercel.

## Estructura de archivos clave

```
portfolio/
├── public/
│   ├── certificados/          # Imágenes de certificados y constancias
│   ├── profile.jpeg           # Foto de perfil
│   └── *.svg                  # SVG genéricos
├── src/
│   ├── app/
│   │   ├── components/        # Componentes de cada sección
│   │   │   ├── Navbar.tsx     # Navegación (incluye selector de idioma y tema)
│   │   │   ├── Hero.tsx       # Presentación principal
│   │   │   ├── About.tsx      # Biografía
│   │   │   ├── Skills.tsx     # Habilidades técnicas
│   │   │   ├── AI.tsx         # Postura sobre IA
│   │   │   ├── Projects.tsx   # Proyectos destacados
│   │   │   ├── Education.tsx  # Formación académica (timeline)
│   │   │   ├── Certificates.tsx # Galería de certificados (tarjetas con lightbox)
│   │   │   ├── Hobbies.tsx    # Intereses personales y muestras artísticas
│   │   │   ├── Contact.tsx    # Información de contacto
│   │   │   └── Footer.tsx     # Pie de página
│   │   ├── layout.tsx         # Layout raíz (metadata, providers)
│   │   ├── page.tsx           # Página principal (ensambla componentes)
│   │   └── globals.css        # Estilos globales + custom Tailwind theme
│   ├── context/
│   │   └── LanguageContext.tsx # Contexto de idioma
│   └── i18n/
│       └── translations.ts    # Traducciones (es/en/pt/fr)
├── memoria.md                 # ← Este archivo
└── README.md
```

## Convenciones de diseño

- **Animaciones:** `Framer Motion` con `FadeIn` (opacity 0→1, y 30→0) y `viewport: once`.
- **Secciones:** `py-32 px-6`, ancho máximo `max-w-4xl` o `max-w-6xl`.
- **Títulos:** `<h2>` con class `text-4xl md:text-5xl font-light`, etiqueta `<p>` gold arriba.
- **Separador dorado:** `<div className="h-px w-16 bg-gold/50 mt-6" />`.
- **Bordes decorativos:** `border-l border-border` con círculos gold en timelines.
- **Glass effect:** `glass-subtle` o `glass` para fondos semitransparentes.
- **Hover en tarjetas:** `hover-lift` (translateY -4px + box-shadow).

---

## Historial de cambios

### 2026-07-08
- **README.md:** Reescribir de boilerplate Next.js a descripción real del portafolio.
- **memoria.md:** Creación del archivo de memoria persistente.
- **Imágenes:** Mover certificados/constancias a `public/certificados/` y eliminar duplicado de perfil en raíz.
- **Education:** Agregar imagen del certificado CS50 de Harvard en el timeline.
- **Certificates.tsx:** Nueva sección con galería de tarjetas para todos los certificados (CS50, Prepa, Pintura, Dibujo).
- **Hobbies.tsx:** Nueva sección personal mostrando intereses y gustos (arte, música, etc.) con las constancias de dibujo/pintura como muestras.
- **Translations:** Agregar claves de traducción para "Certificados" y "Hobbies" en los 4 idiomas.
- **Navbar:** Agregar enlaces a `#certificates` y `#hobbies`.
- **page.tsx:** Integrar componentes `Certificates` y `Hobbies`.
