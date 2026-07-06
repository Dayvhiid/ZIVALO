# Architecture — Zivalo

## High-Level Architecture

Zivalo is a **frontend-only cross-platform mobile and web application**. It follows the standard Expo/React Native architecture with file-based routing, component-based UI, and platform-specific implementations.

```
┌─────────────────────────────────────────────────────────────┐
│                    Zivalo Application                         │
├─────────────────────────────────────────────────────────────┤
│  ┌───────────────────────────────────────────────────────┐  │
│  │                   Expo Router (Routing)                 │  │
│  │  ┌─────────┐  ┌───────────┐  ┌───────────┐  ┌───────┐ │  │
│  │  │ SOS     │  │ Dashboard  │  │ Responder │  │Profile│ │  │
│  │  │ index   │  │ dashboard  │  │ responder │  │profile│ │  │
│  │  └────┬────┘  └─────┬─────┘  └─────┬─────┘  └───┬───┘ │  │
│  └───────┼──────────────┼──────────────┼─────────────┼─────┘  │
│          │              │              │             │        │
│  ┌───────┴──────────────┴──────────────┴─────────────┴─────┐  │
│  │                  UI Components Layer                      │  │
│  │  ┌──────────┐ ┌──────────┐ ┌───────────┐ ┌───────────┐ │  │
│  │  │ SOSButton│ │Proximity │ │  Medical  │ │Incident   │ │  │
│  │  │          │ │Map       │ │  InfoCard │ │Timeline   │ │  │
│  │  ├──────────┤ ├──────────┤ ├───────────┤ ├───────────┤ │  │
│  │  │ Safety   │ │LiveVideo │ │Responder  │ │Proximity  │ │  │
│  │  │ Toggles  │ │Audio     │ │Registrat. │ │Dispatch   │ │  │
│  │  └──────────┘ └──────────┘ └───────────┘ └───────────┘ │  │
│  └─────────────────────────────────────────────────────────┘  │
│                              │                                 │
│  ┌───────────────────────────┴─────────────────────────────┐  │
│  │              Shared Foundation Layer                     │  │
│  │  ┌──────────┐  ┌───────────┐  ┌───────────────────┐    │  │
│  │  │ Themed   │  │ Themed    │  │ AnimatedIcon      │    │  │
│  │  │ Text     │  │ View      │  │ SplashOverlay     │    │  │
│  │  ├──────────┤  ├───────────┤  ├───────────────────┤    │  │
│  │  │ AppTabs  │  │External   │  │ Collapsible       │    │  │
│  │  │ (nav)    │  │Link       │  │                   │    │  │
│  │  └──────────┘  └───────────┘  └───────────────────┘    │  │
│  └─────────────────────────────────────────────────────────┘  │
│                              │                                 │
│  ┌───────────────────────────┴─────────────────────────────┐  │
│  │              Hooks / Constants Layer                     │  │
│  │  ┌──────────┐  ┌───────────────┐  ┌──────────────────┐ │  │
│  │  │useTheme  │  │useColorScheme │  │ Colors / Spacing │ │  │
│  │  └──────────┘  └───────────────┘  └──────────────────┘ │  │
│  └─────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## Major Components

### 1. Routing Layer — Expo Router

Expo Router provides file-based routing. Each file in `src/app/` corresponds to a route:

| Route        | File               | Description                  |
|--------------|--------------------|------------------------------|
| `/`          | `src/app/index.tsx` | Home / SOS screen            |
| `/dashboard` | `src/app/dashboard.tsx` | Live incident dashboard |
| `/responder` | `src/app/responder.tsx` | Responder portal          |
| `/profile`   | `src/app/profile.tsx` | Medical profile & contacts   |
| `_layout`    | `src/app/_layout.tsx` | Root layout with tabs        |

The root layout wraps the application in a `ThemeProvider` and renders `AppTabs` for navigation.

### 2. Tab Navigation — AppTabs

Platform-specific tab implementations:

- **Native** (`src/components/app-tabs.tsx`): Uses `expo-router/unstable-native-tabs` with native tab bar
- **Web** (`src/components/app-tabs.web.tsx`): Uses `expo-router/ui` custom tab list with custom tab buttons

Four tabs: **SOS**, **Live Alert**, **Responder**, **Profile**.

### 3. Domain Components (`src/components/zivalo/`)

All emergency-response-specific components are isolated in this directory:

- **SOSButton** — Hold-to-activate SOS with animated progress
- **SafetyToggles** — Shake, voice, AI fall detection switches
- **ProximityMap** — Mock GPS map with victim/responder positions
- **ProximityDispatchList** — Incident list for responders
- **LiveVideoAudio** — Mock camera feeds and audio waveform
- **IncidentTimeline** — Timestamped event log
- **MedicalInfoCard** — Medical profile display
- **ResponderRegistration** — Responder sign-up/verification form

### 4. Shared UI Components

- **ThemedText** / **ThemedView** — Base components with theme-aware colors
- **ExternalLink** — Link that opens in-app browser (native) or new tab (web)
- **Collapsible** — Expandable/collapsible section
- **WebBadge** — Expo version badge (web only)
- **HintRow** — Development hint display

### 5. Theme System

- `src/constants/theme.ts` — Color palette (light/dark), font definitions, spacing constants
- `src/hooks/use-theme.ts` — Custom hook returning current theme colors
- `src/hooks/use-color-scheme.ts` — Platform `useColorScheme` re-export (native)
- `src/hooks/use-color-scheme.web.ts` — Hydration-safe color scheme for SSR (web)

### 6. Animations

- **AnimatedSplashOverlay** — Keyframe-based splash screen with elastic easing
- **AnimatedIcon** — Rotating glow effect on logo
- **SOSButton** — Pulse animations on SOS button and progress indicator
- **LiveVideoAudio** — Simulated audio waveform with random height bars
- **IncidentTimeline** — Pulsing status indicator dots

## Module Responsibilities

| Module | Responsibility |
|--------|---------------|
| `src/app/_layout.tsx` | Root configuration: theme provider, splash screen, tab navigation |
| `src/app/index.tsx` | SOS trigger UI, countdown modal, safety toggles, quick status display |
| `src/app/dashboard.tsx` | Incident management: proximity map, live streams, safety controls, timeline |
| `src/app/responder.tsx` | Responder workflow: registration, dispatch list, active response, tier-gated views |
| `src/app/profile.tsx` | Medical profile CRUD, emergency contacts management |
| `src/components/zivalo/*` | Domain-specific UI components with mock/prop-driven data |
| `src/components/*` | Shared/reusable UI primitives |
| `src/hooks/*` | Custom React hooks for theme, color scheme |
| `src/constants/theme.ts` | Design tokens: colors, fonts, spacing |

## Request Lifecycle

```
User Action
    │
    ▼
Expo Router matches route from URL/file name
    │
    ▼
React renders page component
    │
    ▼
Component calls sub-components with props
    │
    ▼
useState/useEffect manages local state
    │
    ▼
Component re-renders with updated state
    │
    ▼
User sees updated UI
```

Since there is no backend, every "action" (SOS trigger, responder accept, profile save) is a local state change with mock data.

## Data Flow

```
┌──────────────┐       ┌───────────────┐       ┌────────────────┐
│  User Input  │──────►│  Local State  │──────►│  Re-render UI  │
│  (tap, hold, │       │  (useState)   │       │  (new props)   │
│   type)      │       └───────────────┘       └────────────────┘
└──────────────┘
       │
       ▼
┌──────────────────────────────────────────────────────┐
│  Side Effects (useEffect)                             │
│  - Countdown timers                                   │
│  - Audio waveform simulation                          │
│  - Splash screen hide                                 │
│  - Navigation redirects (router.push)                 │
│  - Alert dialogs                                      │
└──────────────────────────────────────────────────────┘
```

## Design Patterns

### 1. File-Based Routing (Expo Router)
Routes are defined by the file structure under `src/app/`. Each `.tsx` file becomes a route. The `_layout.tsx` file provides a shared layout wrapper.

### 2. Component Composition
Domain screens compose smaller, focused components. For example, `dashboard.tsx` composes `ProximityMap`, `LiveVideoAudio`, and `IncidentTimeline`.

### 3. Platform-Specific Files
Files ending in `.web.tsx` override the default implementation for web platforms. Examples:
- `app-tabs.tsx` (native tabs via `expo-router/unstable-native-tabs`) vs `app-tabs.web.tsx` (custom tabs via `expo-router/ui`)
- `animated-icon.tsx` (native splash with `react-native-worklets`) vs `animated-icon.web.tsx` (web splash with CSS module)
- `use-color-scheme.ts` (direct re-export) vs `use-color-scheme.web.ts` (hydration-safe)

### 4. Props-Driven Components
Domain components receive all data through props with sensible defaults. No data fetching occurs. Example:
```tsx
<SOSButton onSOSTriggered={handleSOSTriggered} isSOSActive={isSOSActive} />
```

### 5. Custom Hooks
Theme and color scheme are abstracted into custom hooks for reusability:
- `useTheme()` returns the current theme's color object
- `useColorScheme()` returns the system color scheme (with web SSR safety)

### 6. CSS-in-JS with NativeWind
Styling uses Tailwind CSS class names via NativeWind, plus `StyleSheet.create()` for complex styles and animations that require runtime values.

## Architectural Decisions

| Decision | Rationale |
|----------|-----------|
| Expo SDK 57 | Provides cross-platform support, managed workflow, and latest React Native features |
| File-based routing | Simplifies navigation structure and URL mapping |
| NativeWind (Tailwind CSS) | Rapid styling with utility classes, consistent design system |
| No state management library | Current application scope does not warrant it; all state is local |
| No backend | Project is at UI prototype stage; backend is future work |
| Platform-specific files | Allows native-feeling implementations per platform while sharing logic |
| Props-driven components | Clear data flow, testable, reusable |
