# Deployment — Zivalo

## Current Status

The project has **no deployment configuration** beyond the default Expo build tooling. There is no Dockerfile, CI/CD pipeline, or production deployment script.

## Environment Variables

**No environment variables are defined in the current codebase.** The project uses no `EXPO_PUBLIC_*` variables, no `.env` file, and no runtime configuration.

For production, the following environment variables would be needed:

| Variable | Description | Required |
|----------|-------------|----------|
| `EXPO_PUBLIC_API_URL` | Backend API base URL | Yes (future) |
| `EXPO_PUBLIC_WS_URL` | WebSocket server URL | Yes (future) |
| `EXPO_PUBLIC_MAPBOX_TOKEN` | Map tile provider token | Yes (future) |
| `EXPO_PUBLIC_SENTRY_DSN` | Error tracking DSN | Optional |

## Build Process

### Development
```bash
npx expo start              # Start dev server
npx expo start --ios        # iOS dev
npx expo start --android    # Android dev
npx expo start --web        # Web dev
```

### Production Builds

Expo Application Services (EAS) is the recommended build service:

```bash
# Install EAS CLI
npx expo install eas-cli

# Configure EAS
npx eas build:configure

# Build for all platforms
npx eas build --platform all

# Build for specific platforms
npx eas build --platform ios
npx eas build --platform android
```

### Web Export (Static)
```json
// app.json configuration
{
  "expo": {
    "web": {
      "output": "static"    // Static export mode
    }
  }
}
```

```bash
# Export static web files
npx expo export --platform web

# Output: dist/ directory with static HTML/CSS/JS
```

## Docker

**No Docker configuration exists.** A future `Dockerfile` for the web deployment might look like:

```dockerfile
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx expo export --platform web

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## Production Deployment

### Mobile (iOS/Android)
- Submit to App Store and Google Play via EAS Submit
- Over-the-air updates via `expo-updates` (not currently configured)
- Code signing managed through EAS credentials

### Web
- Static files in `dist/` can be deployed to:
  - Vercel
  - Netlify
  - AWS S3 + CloudFront
  - Firebase Hosting
  - GitHub Pages
  - Any static file server

## CI/CD

**No CI/CD configuration exists.** Example GitHub Actions workflow for future implementation:

```yaml
name: Zivalo CI/CD
on: [push, pull_request]

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run lint

  build:
    needs: lint
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npx expo export --platform web
      - uses: actions/upload-artifact@v4
        with:
          name: web-build
          path: dist/
```

## Scaling Considerations

- **Mobile:** Expo's managed workflow scales via EAS builds and over-the-air updates
- **Web:** Static export allows CDN-level scalability
- **Backend (future):** Would require horizontal scaling of API servers, database read replicas, and WebSocket connection management for real-time incident updates
- **Real-time:** Future WebSocket infrastructure for live camera feeds and responder tracking would need connection pooling and regional deployment
