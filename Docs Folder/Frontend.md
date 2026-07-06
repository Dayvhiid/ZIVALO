# Frontend — Zivalo

## Overview

Zivalo is built with **Expo SDK 57** (React Native 0.86.0) using **TypeScript**. It targets **iOS**, **Android**, and **Web** from a single codebase. The frontend is the entirety of the application—there is no backend.

## Pages / Screens

### 1. Home / SOS Screen (`src/app/index.tsx`)

The primary emergency activation screen.

**State Managed:**
- `isSOSActive` — Whether SOS has been triggered
- `shakeEnabled`, `voiceEnabled`, `aiFallEnabled` — Safety toggle states
- `showCountdownModal` — 5-second cancellation countdown visibility
- `countdown` — Countdown timer value (5→0)

**Components Used:**
- `SOSButton` — Hold-to-trigger emergency button
- `SafetyToggles` — Shake/voice/fall detection toggles

**User Flows:**
- Hold SOS button → 5-second countdown → Dispatch
- View safety toggles → Enable/disable trigger methods
- Active SOS → Navigate to dashboard

### 2. Incident Dashboard (`src/app/dashboard.tsx`)

Active incident management screen shown after SOS is triggered.

**State Managed:**
- `incidentStatus` — 'Active' | 'Responding' | 'Resolved'
- `panicLocked` — Whether panic lock is active
- `responderRejected` — Whether responder has been rejected
- `activeResponder` — Current responder information

**Components Used:**
- `ProximityMap` — GPS location visualization
- `LiveVideoAudio` — Camera feeds and audio waveform
- `IncidentTimeline` — Event log

**User Flows:**
- View responder on proximity map
- View live camera feeds (front/rear)
- Reject responder → new responder assigned
- Activate panic lock → all sharing frozen
- Resolve incident → return to home

### 3. Responder Portal (`src/app/responder.tsx`)

Emergency personnel interface for dispatch management.

**State Managed:**
- `status` — 'Civilian' | 'Pending Verification' | 'Verified Responder'
- `activeIncident` — Currently accepted incident (or null)
- `responderTier` — 1 | 2 | 3 (demo selector)

**Components Used:**
- `ResponderRegistration` — Credential submission form
- `ProximityMap` — Victim location for active response
- `ProximityDispatchList` — Nearby incident list

**User Flows:**
- Register as responder → Pending → Verified
- View nearby incidents → Accept/Pass
- Active response → View tier-gated victim data
- Mark resolved → Return to dispatch list

### 4. Medical Profile (`src/app/profile.tsx`)

User medical information and emergency contacts management.

**State Managed:**
- `profile` — Full medical profile object
- `isEditing` — Whether in edit mode
- Individual field states for each editable field
- New contact form fields
- Contacts list with add/remove

**Components Used:**
- `MedicalInfoCard` — Read-only medical profile display

**User Flows:**
- View medical information and contacts
- Edit profile fields
- Add emergency contact (max 10)
- Remove emergency contact

## Component Tree

```
App (_layout.tsx)
├── ThemeProvider (DarkTheme / DefaultTheme)
├── AnimatedSplashOverlay
└── AppTabs (navigation)
    ├── Tab: SOS (index.tsx)
    │   ├── SOSButton
    │   ├── SafetyToggles
    │   └── Countdown Modal
    │
    ├── Tab: Live Alert (dashboard.tsx)
    │   ├── ProximityMap
    │   ├── LiveVideoAudio
    │   ├── IncidentTimeline
    │   └── Safety Controls
    │
    ├── Tab: Responder (responder.tsx)
    │   ├── ResponderRegistration
    │   ├── ProximityDispatchList
    │   ├── ProximityMap
    │   └── Medical File / Camera Views
    │
    └── Tab: Profile (profile.tsx)
        ├── MedicalInfoCard
        └── Emergency Contacts Manager
```

## State Management

The application uses **React local state** (`useState` and `useEffect`) exclusively. There is no global state management library.

**Pattern:**
- Each screen manages its own state via `useState`
- Child components receive data through props
- Callback functions (`onSOSTriggered`, `onCancelSOS`, `onAcceptIncident`) pass events upward
- `useEffect` manages side effects (countdown timers, audio simulation, splash screen)

**No state persistence:** Current state is lost on app restart.

## Routing

Expo Router file-based routing:

| Route | File | Tab |
|-------|------|-----|
| `/` | `src/app/index.tsx` | SOS |
| `/dashboard` | `src/app/dashboard.tsx` | Live Alert |
| `/responder` | `src/app/responder.tsx` | Responder |
| `/profile` | `src/app/profile.tsx` | Profile |

Navigation uses `router.push()` from `expo-router`. Tab navigation is configured via `AppTabs` components.

## API Integration

**None.** No API calls, HTTP clients, or data fetching libraries are configured. All data is mocked locally.

## Forms

### Medical Profile Edit Form
- Fields: fullName, age, bloodType, conditions, medications, address, landmark
- No validation library; simple null checks
- TextInput components with appropriate keyboard types

### Responder Registration Form
- Fields: name, DOB, phone, profession, org, badge, region
- Simulated file upload toggle
- Consent toggle switch
- Simple required-field validation

### Emergency Contact Form
- Fields: name, phone, relation
- Max 10 contacts limit
- Duplicate name check not implemented

## Validation

All validation is **inline and minimal**:
- Required field checks (e.g., `if (!name || !badge || !org || !consent)`)
- Numeric input via `keyboardType="numeric"`
- No regex, no schema validation, no form library

## UI Libraries

| Library | Purpose |
|---------|---------|
| NativeWind v5 | Tailwind CSS utility classes for React Native |
| Expo Symbols | SF Symbols (Apple-style icons) for cross-platform icons |
| React Native Reanimated | Keyframe animations (splash screen, pulsing effects) |
| React Native Gesture Handler | Press/touch interactions |
| React Native Safe Area Context | Safe area insets for notched devices |
| Expo Image | Optimized image loading |
| Expo Splash Screen | Splash screen management |
| Expo Web Browser | In-app browser for external links |

## Styling Approach

Two styling methods are used:

1. **NativeWind (Tailwind CSS)** — Used for the majority of layout and styling via `className` props:
   ```tsx
   <View className="flex-1 bg-zinc-50 dark:bg-zinc-950">
   ```

2. **StyleSheet.create** — Used when dynamic values or complex animations are needed:
   ```tsx
   const styles = StyleSheet.create({
     container: { transform: [{ scale: pulseAnim }] }
   });
   ```

## Theme

- **Light/Dark mode** detected via `useColorScheme()` from React Native
- **ThemeProvider** from Expo Router wraps the app
- Custom `useTheme()` hook returns color values from `src/constants/theme.ts`
- `Colors` object defines light and dark color palettes (text, background, backgroundElement, backgroundSelected, textSecondary)

## Platform-Specific Implementations

| Feature | Native (iOS/Android) | Web |
|---------|---------------------|-----|
| Tab Navigation | `expo-router/unstable-native-tabs` | Custom `TabList` + `TabButton` components |
| Splash Animation | `react-native-worklets` + Reanimated | CSS module + simplified Reanimated |
| Color Scheme | Direct `useColorScheme()` from RN | Hydration-safe wrapper |
| External Links | In-app browser (`expo-web-browser`) | `target="_blank"` |

## Accessibility

- `animate-pulse` class names for motion indicators
- `active:` state styles for press feedback
- Semantic text hierarchy with `font-black`, `font-extrabold`, `font-bold` weights
- Color contrast considered in theme (light/dark text on corresponding backgrounds)

## Performance Considerations

- **No virtualization** on ScrollViews (small data sets currently)
- **No image optimization** beyond Expo Image
- **No lazy loading** — all components render
- **Animation performance** uses `useNativeDriver: true` where possible
- **Splash screen** uses native hide-and-animate pattern for smooth transition
