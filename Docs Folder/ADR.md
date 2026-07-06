# Architecture Decision Records (ADR)

## ADR-001: Use Expo SDK 57 (React Native) for Cross-Platform Development

**Status:** Accepted  
**Date:** 2026-07-04

### Context
The application needs to target iOS, Android, and Web from a single codebase while allowing future access to native device features (camera, microphone, GPS, accelerometer).

### Decision
Use Expo SDK 57 with React Native 0.86.0 as the cross-platform framework.

### Rationale
- Expo provides a managed workflow that simplifies build, deployment, and configuration
- Access to native APIs via Expo modules without native code
- Over-the-air updates via `expo-updates` (future)
- EAS Build for CI/CD
- Expo Router for file-based routing
- Strong community and documentation

### Consequences
- Limited to Expo-supported native modules
- Larger bundle size compared to bare React Native
- Dependency on Expo release cycle for SDK upgrades

---

## ADR-002: File-Based Routing with Expo Router

**Status:** Accepted  
**Date:** 2026-07-04

### Context
Navigation structure needed to be intuitive, scalable, and support deep linking.

### Decision
Use Expo Router with file-based routing and typed routes.

### Rationale
- Routes are defined by file structure — no manual route configuration
- Supports deep linking out of the box
- Type-safe navigation with `typedRoutes: true`
- Tab navigation integrated with file system
- Platform-standard URL patterns for web

### Consequences
- Routes are tied to file locations
- Dynamic routes require specific file naming conventions
- Layout files (`_layout.tsx`) wrap child routes

---

## ADR-003: NativeWind (Tailwind CSS) for Styling

**Status:** Accepted  
**Date:** 2026-07-04

### Context
A consistent, maintainable styling approach was needed that works across iOS, Android, and Web.

### Decision
Use NativeWind v5 with Tailwind CSS v4 as the primary styling solution.

### Rationale
- Utility-first CSS provides rapid development
- Consistent design system through Tailwind's design tokens
- Works identically across all platforms
- Dark mode support via `dark:` prefix
- Responsive design via breakpoint prefixes
- Complements (and doesn't replace) StyleSheet for dynamic styles

### Consequences
- Requires PostCSS configuration
- NativeWind is still in preview (v5.0.0-preview.4)
- Some complex animations require falling back to StyleSheet
- Learning curve for developers unfamiliar with Tailwind

---

## ADR-004: Component-Based Architecture with Domain Separation

**Status:** Accepted  
**Date:** 2026-07-04

### Context
Components needed to be organized for clarity, reusability, and domain isolation.

### Decision
Organize components into three categories:
- `src/components/` — Shared/reusable UI components
- `src/components/ui/` — Generic UI primitives
- `src/components/zivalo/` — Domain-specific emergency response components

### Rationale
- Clear separation between generic and domain-specific code
- Easy to find components by responsibility
- Domain components can be independently developed and tested
- Shared components encourage reuse and consistency

### Consequences
- Import paths are longer but more descriptive
- Some components may straddle categories
- Requires discipline to maintain separation

---

## ADR-005: Prop-Driven Components with Mock Data

**Status:** Accepted  
**Date:** 2026-07-04

### Context
At the prototype stage, there is no backend. Components still need to be testable and display meaningful content.

### Decision
Design all domain components to accept data via props with sensible default values. Mock data is defined where no props are provided.

### Rationale
- Components are testable — just provide props
- UI can be developed independently of backend
- Default mock data allows visual development without API
- Clean migration path: replace mock defaults with real API data
- Components are reusable in different contexts

### Consequences
- Props interfaces must be comprehensive
- Default mock data may accidentally ship to production
- Extra props passing scaffold compared to direct data fetching

---

## ADR-006: Platform-Specific Files (`.web.tsx`)

**Status:** Accepted  
**Date:** 2026-07-04

### Context
Some UI components (tab navigation, splash animation, color scheme) require different implementations on web vs. native platforms.

### Decision
Use the `.web.tsx` file extension convention to provide platform-specific implementations.

### Rationale
- Expo/bundler automatically resolves platform-specific files
- Clean separation without `Platform.OS` conditionals throughout code
- Each platform gets optimized implementation
- Web bundle doesn't include native-specific dependencies
- Native bundles don't include web-specific CSS

### Consequences
- Some code duplication between native and web implementations
- Must maintain two files for platform-specific components
- Platform-specific behavior can diverge if not carefully managed

---

## ADR-007: Local State Management Only

**Status:** Accepted  
**Date:** 2026-07-04

### Context
The application currently has no complex global state requirements.

### Decision
Use only React local state (`useState` + `useEffect`) with no global state management library.

### Rationale
- Sufficient for current application scale and complexity
- No additional dependency or bundle size increase
- Simplifies the mental model for new developers
- Easy to introduce state management later (React Context, Zustand, Redux)

### Consequences
- Prop drilling for shared data
- State reset on component unmount
- More difficult to share state across tabs/screens
- Will need state management solution as app grows

---

## ADR-008: Theme System with Light/Dark Mode

**Status:** Accepted  
**Date:** 2026-07-04

### Context
The application needs to support system light/dark mode preference with a consistent theme API.

### Decision
Implement a theme system using:
- React Native's `useColorScheme()` for system preference detection
- Expo Router's `ThemeProvider` for theme context
- Custom `useTheme()` hook returning color values from `src/constants/theme.ts`

### Rationale
- Follows Expo/React Native best practices
- Automatic system preference detection
- Consistent color tokens across the application
- Custom hook provides type-safe theme access
- Works with both NativeWind (`dark:`) and runtime styling

### Consequences
- Limited to two themes (light/dark)
- Custom theme hook duplicates some Expo Router functionality
- Theme colors must be defined in two places (Tailwind config + theme.ts)

---

## ADR-009: Trust Tier Access Model

**Status:** Accepted  
**Date:** 2026-07-04

### Context
Victim data privacy is critical. Different types of responders need different levels of access to victim information during an emergency.

### Decision
Implement a three-tier access control model:
- **Tier 1** (Government Dispatch) — Full access
- **Tier 2** (Private Security) — Limited access  
- **Tier 3** (NGO/Volunteer) — Minimal access

### Rationale
- Balances victim privacy with responder operational needs
- Aligns with real-world emergency response hierarchies
- Granular enough for meaningful access control
- Simple enough to implement and audit
- Legally defensible data access model

### Consequences
- Adds complexity to data access layer
- Requires backend enforcement (currently all client-side)
- Tier verification process must be robust
- Regular audits needed to prevent tier abuse
