# Zivalo

**The light that calls for you.**

Zivalo is a cross-platform personal safety and emergency response application built with Expo (React Native). It connects individuals in distress with verified responders (police, EMT, private security, community volunteers) through a tiered-access emergency dispatch system.

## Features

- **SOS Emergency Trigger** — Hold-to-activate SOS button with a 3-second hold and 5-second cancellation countdown
- **Hands-Free Triggers** — Shake detection, voice keyword activation ("HELP HELP"), and AI-powered fall detection
- **Live Incident Dashboard** — Real-time proximity map showing victim and responder positions
- **Live Video & Audio Streaming** — Front/rear camera feeds with ambient audio monitoring (mock implementation)
- **Incident Timeline** — Cryptographic evidence chain log with timestamps
- **Responder Portal** — Registration, verification workflow, and tier-based dispatch acceptance
- **Tiered Data Access** — Three trust tiers (T1: Government Dispatch, T2: Private Security, T3: NGO/Community) governing access to medical data, camera feeds, and location history
- **Medical Profile** — Editable emergency medical information (blood type, conditions, medications, address, landmarks)
- **Emergency Contacts Management** — Add/remove up to 10 emergency contacts
- **Panic Lock** — Freezes all data sharing and screen with silent SOS backup
- **Dark Mode** — Full light/dark theme support
- **Cross-Platform** — iOS, Android, and Web

## Tech Stack

| Layer          | Technology                                              |
| -------------- | ------------------------------------------------------- |
| Framework      | Expo SDK 57 (React Native 0.86.0)                       |
| Language       | TypeScript ~6.0                                         |
| Routing        | Expo Router (file-based routing)                        |
| Styling        | NativeWind v5 (Tailwind CSS v4) + StyleSheet            |
| Animations     | React Native Reanimated 4.5 + React Native Worklets     |
| Gestures       | React Native Gesture Handler                            |
| Icons          | Expo Symbols (SF Symbols)                               |
| Images         | Expo Image                                              |
| Splash Screen  | Expo Splash Screen                                      |
| Web Support    | React Native Web ~0.21                                  |
| Linting        | ESLint 9 + eslint-config-expo                           |
| Build          | Expo Application Services (EAS)                         |

## Architecture Summary

Zivalo is a **frontend-only mobile and web application**. All data is currently mocked/hardcoded. The architecture follows:

- **File-based routing** via Expo Router (`src/app/`)
- **Tab navigation** with four screens: SOS, Live Alert, Responder, Profile
- **Component-based UI** with reusable components under `src/components/zivalo/`
- **Platform-specific implementations** using `.web.tsx` file extensions
- **Theme system** using React Native's `useColorScheme()` and custom `useTheme()` hook
- **Local state management** via React `useState`/`useEffect` (no external state library)

> **Note:** There is no backend server, database, authentication system, or API integration in the current codebase. The application is a UI prototype.

## Installation

```bash
# Clone the repository
git clone https://github.com/MichaelPraise/Zivalo.git
cd zivalo

# Install dependencies
npm install
```

## Local Development

```bash
# Start the Expo development server
npx expo start

# Start for specific platforms
npm run ios       # iOS simulator
npm run android   # Android emulator
npm run web       # Web browser
```

The development server provides QR codes for Expo Go on physical devices.

## Environment Variables

The project currently defines **no environment variables**. There is no `.env` file or `EXPO_PUBLIC_*` variables defined in the codebase.

## Running the Application

```bash
# All platforms
npx expo start

# Web only (static output)
npx expo start --web
```

## Testing

There are **no tests** in the current codebase. No test runner, test files, or test configuration exist.

## Deployment

```bash
# Build for production (requires EAS account)
npx eas build --platform all

# Web deployment (static export)
npx expo export --platform web
```

The Expo project is configured for static web output (`app.json` → `web.output: "static"`).

## Folder Structure

```
zivalo/
├── assets/
│   ├── expo.icon/                    # iOS icon assets
│   └── images/                       # App images (logo, splash, tab icons)
├── scripts/
│   └── reset-project.js              # Utility to reset project to blank state
├── src/
│   ├── app/                          # Expo Router pages
│   │   ├── _layout.tsx               # Root layout (theme provider + tabs)
│   │   ├── index.tsx                 # Home / SOS screen
│   │   ├── dashboard.tsx             # Live incident dashboard
│   │   ├── profile.tsx               # Medical profile & contacts
│   │   └── responder.tsx             # Responder portal
│   ├── components/
│   │   ├── animated-icon.tsx         # Splash animation (native)
│   │   ├── animated-icon.web.tsx     # Splash animation (web)
│   │   ├── animated-icon.module.css  # CSS module for web splash
│   │   ├── app-tabs.tsx              # Tab navigation (native)
│   │   ├── app-tabs.web.tsx          # Tab navigation (web)
│   │   ├── external-link.tsx         # External URL opener
│   │   ├── hint-row.tsx              # Hint display component
│   │   ├── themed-text.tsx           # Themed text component
│   │   ├── themed-view.tsx           # Themed view component
│   │   ├── web-badge.tsx             # Expo web badge
│   │   ├── ui/
│   │   │   └── collapsible.tsx       # Collapsible section
│   │   └── zivalo/                   # Domain-specific components
│   │       ├── sos-button.tsx        # SOS trigger button
│   │       ├── safety-toggles.tsx    # Safety trigger toggles
│   │       ├── responder-registration.tsx  # Responder signup
│   │       ├── proximity-map.tsx     # GPS proximity map
│   │       ├── proximity-dispatch-list.tsx # Incident list
│   │       ├── medical-info-card.tsx # Medical info display
│   │       ├── live-video-audio.tsx  # Camera & audio streams
│   │       └── incident-timeline.tsx # Incident event log
│   ├── constants/
│   │   └── theme.ts                  # Colors, fonts, spacing
│   ├── hooks/
│   │   ├── use-theme.ts              # Theme hook
│   │   ├── use-color-scheme.ts       # Color scheme (native)
│   │   └── use-color-scheme.web.ts   # Color scheme (web SSR)
│   └── global.css                    # Tailwind CSS entry point
├── .vscode/
│   ├── extensions.json               # Recommended extensions
│   └── settings.json                 # Editor settings
├── app.json                          # Expo configuration
├── eslint.config.js                  # ESLint config
├── metro.config.js                   # Metro bundler config
├── nativewind-env.d.ts               # NativeWind type declarations
├── package.json                      # Dependencies & scripts
├── postcss.config.mjs                # PostCSS config
└── tsconfig.json                     # TypeScript config
```

## Contributing

Please see [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

[MIT](./LICENSE)
