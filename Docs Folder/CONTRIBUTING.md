# Contributing to Zivalo

## Development Workflow

1. **Fork the repository** on GitHub
2. **Clone your fork**:
   ```bash
   git clone https://github.com/your-username/Zivalo.git
   cd zivalo
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Create a feature branch** (see branch naming below)
5. **Make your changes**
6. **Run lint**:
   ```bash
   npm run lint
   ```
7. **Test your changes** manually in Expo Go or simulator
8. **Commit your changes** (see commit conventions below)
9. **Push to your fork** and create a Pull Request

## Branch Naming

Use the following prefixes:

| Prefix | Purpose |
|--------|---------|
| `feature/` | New features |
| `fix/` | Bug fixes |
| `refactor/` | Code refactoring |
| `docs/` | Documentation changes |
| `chore/` | Build tasks, dependencies, configuration |
| `style/` | Styling/UI changes (not logic) |

Examples:
- `feature/real-time-sos-websocket`
- `fix/responder-tier-permissions`
- `refactor/safety-toggles-state`
- `docs/api-authentication`
- `chore/update-expo-sdk-58`

## Commit Conventions

This project follows **Conventional Commits**:

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

### Types

| Type | Usage |
|------|-------|
| `feat` | New feature |
| `fix` | Bug fix |
| `refactor` | Code change that neither fixes a bug nor adds a feature |
| `docs` | Documentation only |
| `style` | UI/formatting changes (no logic change) |
| `chore` | Build, deps, config changes |
| `perf` | Performance improvement |
| `test` | Adding or updating tests |
| `security` | Security fix |

### Examples

```
feat(sos): add WebSocket connection for real-time dispatch
fix(dashboard): resolve panic lock not freezing camera feeds
refactor(safety-toggles): extract toggle state into custom hook
docs(readme): update installation instructions
chore(deps): upgrade expo from 57 to 58
```

## Pull Request Process

1. **Create a PR** against the `main` branch
2. **Title** should follow the commit convention format
3. **Description** should include:
   - What problem does this solve?
   - How does it solve it?
   - Screenshots (for UI changes)
   - Testing steps
4. **Link any related issues** (e.g., "Closes #42")
5. **Ensure CI passes** (once CI is configured)
6. **Request review** from at least one maintainer
7. **Address review feedback** with additional commits
8. **Squash commits** before merge (if requested)

## Coding Standards

### TypeScript
- **Strict mode** enabled (`strict: true` in `tsconfig.json`)
- Define explicit interfaces for all component props
- Use `interface` over `type` for object shapes
- Use `type` for unions, intersections, and primitives
- Avoid `any`; use `unknown` when type is truly unknown
- Use path aliases (`@/` for `src/`, `@/assets/` for `assets/`)

### React / React Native
- Functional components only (no class components)
- Use hooks for state and side effects
- Keep components focused (single responsibility)
- Extract reusable logic into custom hooks
- Use props for data passing; avoid prop drilling with composition

### Naming Conventions
- **Files:** `kebab-case.tsx` for pages, `kebab-case.tsx` for components, `kebab-case.ts` for utilities
- **Components:** `PascalCase`
- **Functions:** `camelCase`
- **Constants:** `UPPER_SNAKE_CASE` or `PascalCase` for objects
- **Interfaces:** `PascalCase` (e.g., `SOSButtonProps`)
- **Types:** `PascalCase` (e.g., `RegistrationStatus`)

### Styling
- Prefer NativeWind (`className`) for most styling
- Use `StyleSheet.create()` when dynamic values or complex animations are needed
- Use theme colors from `@/constants/theme` (not hardcoded values)
- Follow Tailwind CSS conventions (utility-first)

### Platform-Specific Code
- Use `.web.tsx` suffix for web-only implementations
- Use `Platform.OS` checks for minor platform differences
- Keep platform-specific code minimal; share logic where possible

### State Management
- Current approach: local `useState` / `useEffect`
- Extract shared state into custom hooks when used by multiple components
- Avoid premature introduction of global state management

## Project Structure

```
src/
├── app/           # Expo Router pages (file-based routing)
├── components/    # Reusable UI components
│   ├── ui/        # Generic UI primitives
│   └── zivalo/    # Domain-specific components
├── constants/     # Design tokens, configuration
├── hooks/         # Custom React hooks
└── global.css     # Tailwind CSS entry point
```

- **Pages** go in `src/app/`
- **Reusable components** go in `src/components/`
- **Domain-specific components** go in `src/components/zivalo/`
- **Hooks** go in `src/hooks/`
- **Constants** go in `src/constants/`

## Getting Help

- Open a GitHub Discussion for questions
- Create a GitHub Issue for bugs or feature requests
- Join the Expo community at https://chat.expo.dev
