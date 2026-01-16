# Inch

**Tiny rituals, effortlessly remembered.**

Inch is a lightweight Progressive Web App for managing recurring personal routines. It holds your checklists and gently reminds you when it's time — then gets out of your way.

## Features

- **Routines** — Named checklists for recurring tasks (morning routine, weekly review, pre-flight packing)
- **Triggers** — Schedule reminders daily, weekly, or monthly — or trigger manually
- **Frictionless completion** — One tap per item, no confirmations, no celebrations
- **Catch-up friendly** — "Earlier today" section shows missed routines without guilt
- **Offline-ready** — Works without internet, installable on your home screen
- **Privacy-first** — All data stays on your device (localStorage)

## Philosophy

| Principle | Meaning |
|-----------|---------|
| Invisible until needed | No dashboards. Appears when triggered, disappears when done. |
| Zero guilt | No streaks, no judgmental messages. Missed routines are neutral. |
| Frictionless | One tap per item. No friction, no fanfare. |
| Your servant, not your coach | Holds what you tell it. Doesn't lecture or optimize. |

## Architecture

```
src/
├── assets/          # Global CSS (Tailwind)
├── components/      # Reusable Vue components
│   └── RoutineCard.vue
├── composables/     # Vue composables
│   └── useRoutineReminders.ts
├── router/          # Vue Router configuration
├── stores/          # Pinia stores (state management)
│   └── routines.ts
├── types/           # TypeScript type definitions
│   └── routine.ts
└── views/           # Page-level components
    ├── RoutineListView.vue
    ├── RoutineCreateView.vue
    ├── RoutineEditView.vue
    └── RoutineActiveView.vue
```

**Tech stack**: Vue 3, TypeScript, Vite, Tailwind CSS, Pinia, vite-plugin-pwa

**Data storage**: localStorage (device-local, no backend required)

## Local Development (macOS)

### Prerequisites

- **Node.js** 18+ — Install via [Homebrew](https://brew.sh/):
  ```bash
  brew install node
  ```

### Setup

```bash
# Clone the repository
git clone https://codeberg.org/schwarzdev/inch.git
cd inch

# Install dependencies
npm install

# Start development server
npm run dev
```

The app runs at `http://localhost:5173`

### Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint issues |
| `npm run format` | Format code with Prettier |

### Regenerate PWA Icons

```bash
node scripts/generate-icons.js
```

## License

MIT — see [LICENSE.md](LICENSE.md)
