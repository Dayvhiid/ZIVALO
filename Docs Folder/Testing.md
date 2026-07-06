# Testing — Zivalo

## Current Status

**No tests exist in the current codebase.**

- No test runner configured
- No test files (`.test.ts`, `.spec.tsx`, `__tests__/`)
- No test configuration (no `jest.config.js`)
- No QA or E2E testing framework
- No testing scripts in `package.json` (only `start`, `reset-project`, `android`, `ios`, `web`, `lint`)

## Testing Framework Recommendation

Based on the Expo/React Native stack:

| Layer | Framework | Purpose |
|-------|-----------|---------|
| Unit Tests | Jest + React Native Testing Library | Component rendering, business logic |
| Component Tests | React Native Testing Library | User interactions, state changes |
| Integration Tests | React Native Testing Library | Screen-level flows |
| E2E Tests | Detox or Maestro | Full app flows on device/emulator |
| Visual Regression | Storybook + Chromatic | UI component snapshots |

## Current Package Dependencies

The `package.json` does not include any testing-related dependencies. The following would need to be added:

```bash
npx expo install jest @testing-library/react-native @testing-library/jest-dom
npm install -D @types/jest jest-expo
```

## Suggested Test Files

### 1. Unit Tests — Components

| File | What to Test |
|------|-------------|
| `src/components/zivalo/__tests__/sos-button.test.tsx` | Hold progress animation, press-in/out handlers, SOS active/inactive states |
| `src/components/zivalo/__tests__/safety-toggles.test.tsx` | Toggle state changes, switch callbacks, visual states |
| `src/components/zivalo/__tests__/medical-info-card.test.tsx` | Rendering profile data, empty states, loading |
| `src/components/zivalo/__tests__/proximity-map.test.tsx` | Rendering with responder data, default responder fallback |
| `src/components/zivalo/__tests__/incident-timeline.test.tsx` | Events rendering, status colors, timeline ordering |
| `src/components/zivalo/__tests__/live-video-audio.test.tsx` | Camera tab switching, mute toggle, waveform rendering |
| `src/components/zivalo/__tests__/responder-registration.test.tsx` | Form validation, status transitions, consent toggle |
| `src/components/zivalo/__tests__/proximity-dispatch-list.test.tsx` | Incident list rendering, accept/pass handlers, empty state |

### 2. Unit Tests — Hooks

| File | What to Test |
|------|-------------|
| `src/hooks/__tests__/use-theme.test.ts` | Returns correct colors for light/dark schemes |

### 3. Screen Tests

| File | What to Test |
|------|-------------|
| `src/app/__tests__/index.test.tsx` | SOS button rendering, toggle interactions, countdown modal |
| `src/app/__tests__/dashboard.test.tsx` | Incident status display, panic lock, responder rejection |
| `src/app/__tests__/responder.test.tsx` | Registration vs dispatch list view, tier selection |
| `src/app/__tests__/profile.test.tsx` | Profile display, edit mode toggle, contact add/remove |

### 4. Edge Cases to Test

| Scenario | Expected Behavior |
|----------|-------------------|
| User releases SOS hold before 3 seconds | Progress resets, no SOS triggered |
| Countdown reaches 0 | SOS activates, navigates to dashboard |
| User cancels during countdown | Modal dismissed, no dispatch |
| All 3 safety toggles disabled | App continues to function without automatic triggers |
| 10 emergency contacts already exist | Add button disabled, alert shown |
| Empty contacts list | "No contacts" state displayed |
| Responder with Tier 3 tries to view medical data | Restricted view shown |
| No incidents in dispatch list | "No Active Emergencies" empty state |
| Panic lock activated | All feeds frozen, secondary alert sent |

## How to Run Tests (Future)

```bash
# Run all tests
npm test

# Run with coverage
npm test -- --coverage

# Watch mode
npm test -- --watch

# Run specific test file
npm test -- SOSButton
```

## Test Coverage Goals (Recommended)

| Category | Target |
|----------|--------|
| Components | 80%+ |
| Hooks | 90%+ |
| Screens | 70%+ |
| Overall | 75%+ |

## Missing Test Infrastructure

The following infrastructure needs to be set up before writing tests:

1. Add `jest.config.js` or `jest.config.ts` with Expo preset
2. Add testing dependencies to `package.json`
3. Add `test` script to `package.json` scripts
4. Configure Jest to handle `.tsx`, `.ts`, `.css` modules, and NativeWind class names
5. Set up test mocks for:
   - `expo-router` (navigation)
   - `expo-symbols` (icon rendering)
   - `react-native-reanimated` (animations)
   - `expo-image` (image loading)
   - `expo-splash-screen`
   - `react-native-safe-area-context`
