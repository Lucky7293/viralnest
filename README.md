# ViralNest — SMM Panel

A professional **Social Media Marketing (SMM) panel** website built with React, TypeScript, and Vite. ViralNest offers a dark-mode UI with a purple-to-cyan gradient design, a multi-platform service catalog, and an integrated AI chatbot for 24/7 customer support.

---

## Live Preview

> Deployed on Replit — [View Live Site](https://web-site-builder--luckysingh24356.replit.app/)

---

## Screenshots

| Home | Services |
|------|----------|
| Dark hero section with gradient CTA | Platform cards with service categories |

---

## Features

- **Dark Mode UI** — Deep dark background with purple-to-cyan gradient accent system
- **4-Page Website** — Home, Services, About, and Contact
- **Service Catalog** — 8 social media platforms with categorized service listings
- **AI Chatbot** — Noupe-powered chatbot for instant customer support
- **Smooth Animations** — Framer Motion transitions and scroll-triggered effects
- **Contact Form** — Validated with react-hook-form and Zod schema
- **Fully Responsive** — Works on mobile, tablet, and desktop

---

## Pages

| Page | Description |
|------|-------------|
| **Home** | Hero section, feature highlights, testimonials, stats, and CTA |
| **Services** | Platform filter tabs + service cards (Instagram, YouTube, TikTok, Twitter/X, Facebook, Telegram, Spotify, LinkedIn) |
| **About** | Team story, mission, values, and why choose ViralNest |
| **Contact** | Validated contact form with location, email, and phone info |

---

## Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | React 18 + TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS v4 |
| Routing | Wouter |
| Animations | Framer Motion |
| UI Components | shadcn/ui (Radix UI primitives) |
| Form Validation | react-hook-form + Zod |
| Icons | Lucide React + React Icons |
| Chatbot | Noupe AI (script integration) |

---

## Project Structure

```
viralnest/
├── public/              # Static assets (favicon, images)
├── src/
│   ├── pages/           # Page components
│   │   ├── home.tsx
│   │   ├── services.tsx
│   │   ├── about.tsx
│   │   └── contact.tsx
│   ├── components/
│   │   ├── layout.tsx   # Navbar + Footer wrapper
│   │   └── ui/          # shadcn/ui component library
│   ├── hooks/           # Custom React hooks
│   ├── lib/             # Utility functions (cn, etc.)
│   ├── App.tsx          # Root app with wouter routing
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles + Tailwind theme
├── index.html           # HTML entry (Noupe chatbot script here)
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript configuration
└── package.json         # Dependencies
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/viralnest.git
cd viralnest

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
pnpm build
pnpm serve
```

---

## Chatbot Setup

The AI chatbot uses [Noupe](https://noupe.com). The script is embedded in `index.html`:

```html
<script
  id="noupe-chat-widget-script"
  src="https://widget.noupe.com/chat-widget.min.js"
  data-chat-bot-id="YOUR_BOT_ID"
></script>
```

A training document (`ViralNest_Chatbot_Training.md`) is included to configure the chatbot's knowledge base with all site content, FAQs, and service information.

---

## Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| Primary | `#7c3aed` (Purple) | Buttons, headings |
| Accent | `#06b6d4` (Cyan) | Highlights, gradient end |
| Background | `#030712` | Page background |
| Surface | `#0f172a` | Cards, panels |
| Text | `#f8fafc` | Body text |

---

## Project Context

This project was built as part of the **IBM SkillsBuild x Bharat Cares** internship program to demonstrate full-stack web development skills including:

- React component architecture and TypeScript
- Dark-mode design systems with Tailwind CSS
- Third-party AI chatbot integration
- Form validation and routing in a single-page application
- Production deployment on Replit

---

## License

This project is for educational and demonstration purposes.

---

*Built with React + Vite — Deployed on Replit*
