# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
yarn dev        # Start development server
yarn build      # Type-check and build for production
yarn lint       # Run ESLint
yarn preview    # Preview production build
```

## Architecture

This is a React 19 + TypeScript + Vite application using:
- **Tailwind CSS 4** for styling
- **shadcn/ui** (new-york style) for UI components — all components live in `src/components/ui/`
- **next-themes** for dark/light/system theme switching via `ThemeProvider` in `src/components/theme-provider.tsx`
- **React Router DOM v7** for routing
- **React Hook Form + Zod** for form validation

### Path alias
`@/` maps to `./src/` (configured in both `tsconfig.json` and `vite.config.ts`).

### Routing (`src/App.tsx`)
- `/` → `LoginForm` (login/registration page)
- `/dashboard` → `Home` (main dashboard view, wrapped in `Dashboard` layout)

### Layout structure
- `src/layout/header.tsx` — top bar with title and `ModeToggle`
- `src/layout/dashboard.tsx` — dashboard shell layout
- `src/pages/home.tsx` — dashboard home, composes `AppSidebar` + `Header` inside `SidebarProvider`
- `src/pages/login.tsx` — split-screen login form (left: image, right: form with username/phone/email/password fields)

### Sidebar
`src/components/app-siderbar.tsx` (note the typo in the filename) renders the collapsible sidebar using shadcn's `Sidebar` primitives.

### Adding new shadcn components
Components are scaffolded with the shadcn CLI. The config is in `components.json`. New components go into `src/components/ui/`.
