# Known Issues & Technical Debt

## Technical Debt

| Issue | Location | Impact | Recommendation |
|-------|----------|--------|----------------|
| Frontend not connected to backend | All screens and components | App runs on mock data; no real API calls | Connect frontend to backend API at `/api/v1/` |
| No frontend test coverage | Entire application | No regression safety | Add Jest + React Native Testing Library, aim for 75%+ coverage |
| No backend test coverage | `backend/test/` | Test structure exists but needs review | Verify and expand Jest tests for all controllers, services, and models |
| Hardcoded mock data | All screens and components | Demo data in source code; privacy risk | Remove all hardcoded personal data, connect to API |
| No state persistence | All screens | Data lost on app restart | Add SecureStore for settings, AsyncStorage for draft data |
| No global state management | All screens | Prop drilling for shared state | Consider Zustand or React Context for global state |
| No error boundaries | All screens | Unhandled errors crash the app | Add React Error Boundaries to each screen |
| No loading states | All screens | No feedback during async operations | Add loading skeletons/spinners |
| No accessibility labels | Most components | Not screen-reader friendly | Add `accessible` and `accessibilityLabel` props |
| No i18n | Entire application | English-only; no localization support | Add i18next or react-native-i18n |
| Native tab bar uses unstable API | `src/components/app-tabs.tsx` | Import from `expo-router/unstable-native-tabs` | Migrate to stable tabs API when available |
| `timerInterval` stored in state | `src/app/index.tsx:24` | Storing interval IDs in state is an anti-pattern | Use `useRef` for interval/ timer references |

## Potential Bugs

| Bug | Location | Description |
|-----|----------|-------------|
| Timer memory leak | `src/app/index.tsx:31-50` | `useEffect` cleanup only clears the local `interval` variable, not `timerInterval` state; rapid toggle could leak intervals |
| Empty dependency array | `src/app/index.tsx:50` | `useEffect` depends on `showCountdownModal` but doesn't list all used values (missing linter warning check) |
| `setTimerInterval` never used | `src/app/index.tsx:45` | Interval reference stored in state but never used by cancellation (cancel uses `timerInterval` state which could be stale) |
| Contact list key | `src/app/profile.tsx:258` | Uses `index` as `key` prop for mapped contacts; causes rendering issues on delete |
| Stale closure in countdown | `src/app/index.tsx:35-43` | `activateSOS()` is called inside `setCountdown` callback which may capture stale state |
| Unused import | `src/app/index.tsx:2` | `Modal` is used, `Text`, `ScrollView`, `Pressable` are used — but import order is not optimized |
| `alert()` usage | Multiple locations | `alert()` is not suitable for production; no user-facing error handling strategy |
| Missing catch block | `src/components/animated-icon.tsx:53` | `SplashScreen.hideAsync().finally(...)` — no error handling for hide failure |

## Refactoring Opportunities

| Area | Current | Proposed |
|------|---------|----------|
| State management | Scattered `useState` calls | Custom hooks per domain (useSOS, useIncident, useProfile) |
| Timer logic | Inline `useEffect` + `setInterval` | Custom `useCountdown` hook |
| Form validation | Inline checks | Zod schema validation |
| Platform splitting | `.web.tsx` files | Consider `Platform.select` where differences are small |
| Theme colors | Hardcoded Tailwind classes | More theme-aware components |
| Mock data | Inline in components | Extract to `src/constants/mock-data.ts` |
| Navigation | Direct `router.push()` | Typed route constants |
| Component sizes | Large files (dashboard.tsx: 175 lines, profile.tsx: 281 lines) | Extract sub-sections into smaller components |

## Performance Bottlenecks

| Issue | Location | Impact |
|-------|----------|--------|
| No image caching | Logo/assets | Splash and icon images load on every render |
| No `FlatList` for lists | Contacts, dispatch list | `ScrollView` renders all items even if off-screen |
| `setInterval` for waveform | `live-video-audio.tsx:19-23` | Runs every 180ms even when component is off-screen |
| No React.memo | All components | Unnecessary re-renders on parent state change |
| No scroll event optimization | All ScrollViews | No debounced scroll handlers |
| Animation on JS thread | Some animations | Use `useNativeDriver: true` consistently |

## Security Concerns

| Issue | Location | Severity |
|-------|----------|----------|
| Hardcoded PII in source | `profile.tsx`, mock data | High |
| Client-side verification bypass | `responder-registration.tsx` | High |
| Frontend not connected to backend | All screens | High — backend auth exists but frontend uses mock data |
| No HTTPS enforcement | N/A (no network calls) | Medium (future) |
| Plaintext data in state | All state | Medium |

### Resolved (Backend)

The following concerns have been addressed on the backend but the frontend has not yet been connected:

| Issue | Backend Implementation |
|-------|-----------------------|
| No authentication | JWT-based auth with bcrypt password hashing in `backend/src/services/authService.js` |
| Client-side verification bypass | Server-side responder verification workflow in `backend/src/controllers/responderController.js` |
| No input sanitization | Zod schema validation in `backend/src/middleware/validate.js` |
| No rate limiting | `express-rate-limit` on auth endpoints in `backend/src/middleware/rateLimiter.js` |
| Tier access | Trust tier enforcement in `backend/src/middleware/tierAccess.js` and `backend/src/utils/tierAccess.js` |
| Error tracking | Sentry integration in `backend/src/app.js` |

## Missing Features (Pre-Production)

### Implemented (Backend)

- [x] Backend API server — Express REST API in `backend/src/app.js` and `backend/src/server.js`
- [x] Database — MongoDB via Mongoose (11 models in `backend/src/models/`)
- [x] User authentication — JWT register/login/refresh/logout in `backend/src/services/authService.js`
- [x] Push notifications — Firebase Cloud Messaging in `backend/src/services/notificationService.js`
- [x] SMS gateway integration — Twilio SOS alerts in `backend/src/services/smsService.js`
- [x] Error tracking — Sentry in `backend/src/app.js`
- [x] Input validation — Zod schemas in `backend/src/middleware/validate.js`
- [x] Rate limiting — `express-rate-limit` in `backend/src/middleware/rateLimiter.js`
- [x] Trust tier access control — in `backend/src/middleware/tierAccess.js`
- [x] Secure evidence storage — Encryption references in evidence model and tier-gated download

### Still Missing

- [ ] Frontend connected to backend (currently using mock data)
- [ ] Real-time WebSocket for live updates (e.g., Socket.io)
- [ ] GPS / location services integration
- [ ] Camera & microphone permissions + actual capture
- [ ] Shake detection sensor integration
- [ ] Voice keyword recognition integration
- [ ] AI fall detection integration
- [ ] File upload for responder ID cards
- [ ] Over-the-air updates (expo-updates)
- [ ] Analytics
- [ ] Unit and E2E tests (frontend)
- [ ] Backend test coverage needs verification and expansion
