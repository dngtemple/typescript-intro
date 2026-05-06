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
- **Firebase** (v12) for authentication — config in `firebase.ts` at project root, exports `auth`
- **nuqs** for URL-based state management (query parameters)

### Path alias
`@/` maps to `./src/` (configured in both `tsconfig.json` and `vite.config.ts`).

### Environment variables
Firebase requires these in `.env`:
```
VITE_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID
VITE_FIREBASE_APP_ID
```

### Routing (`src/App.tsx`)
- `/` → `LoginForm` (lazy-loaded, login/registration page)
- `/dashboard` → `Dashboard` layout with nested `Home` page via `<Outlet>`

The dashboard route uses `React.lazy` + `<Suspense>` for code splitting.

### Layout structure
- `src/layout/header.tsx` — sticky top bar with notification icon and `ModeToggle`
- `src/layout/dashboard.tsx` — dashboard shell with `AppSidebar`, `Header`, and `<Outlet>` for nested routes
- `src/pages/home.tsx` — dashboard home wrapped in `SidebarProvider`
- `src/pages/login.tsx` — split-screen login form (left: image, right: form with Google OAuth + username/phone/email/password fields)

### Authentication
Google OAuth is implemented via `signInWithPopup` in `src/pages/login.tsx`. There is currently no auth state context, protected routes, or post-login redirect — these are not yet implemented.

### Sidebar
`src/components/app-siderbar.tsx` (note the typo in the filename) renders the collapsible sidebar using shadcn's `Sidebar` primitives. Sidebar collapses on logo click via `toggleSidebar()`.

### Custom hooks
- `src/hooks/use-mobile.ts` — `useIsMobile()`: returns boolean, breakpoint at 768px
- `src/hooks/usePagination.ts` — `usePagination<T>(items)`: URL-driven pagination via `nuqs` query params (`pageNumber`, `pageSize`); returns page items, navigation helpers, and `changePageSize()`

### Utilities
- `src/lib/utils.ts` — `cn()` using `clsx` + `tailwind-merge` (the canonical one used by shadcn components)
- `src/utils/cn.ts` — duplicate `cn()` implementation (prefer `src/lib/utils.ts`)
- `src/utils/getBrowser.ts` — `getBrowser()` using `react-device-detect`

### Table components
`src/components/table/` contains memoized `TableHeader` and `TableContent` components for building data tables.

### Adding new shadcn components
Components are scaffolded with the shadcn CLI. The config is in `components.json`. New components go into `src/components/ui/`.
