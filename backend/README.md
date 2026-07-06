# Zivalo Backend

A Node.js/Express REST API for the Zivalo personal safety application. This service provides authentication, SOS incident management, responder dispatch with tier-based access control, evidence management, and push/SMS notifications.

## Features

### Authentication & User Management
- User registration with email/phone and password
- JWT-based access and refresh token authentication
- Profile retrieval, update, and account deletion
- bcrypt password hashing (12 rounds)

### SOS Incident Management
- Create SOS incidents with GPS coordinates and trigger type (manual, shake, voice, fall)
- Incident lifecycle: Active → Responding → Resolved
- Incident timeline with cryptographic event logging
- Panic lock mechanism to freeze data sharing
- Rate-limited SOS trigger (3 per hour)

### Responder System
- Responder registration with professional credentials (profession, organization, badge, region)
- Three-state verification workflow: pending → verified → rejected
- Admin verification endpoint
- Trust tier assignment (T1: Government, T2: Private Security, T3: NGO/Community)

### Dispatch Management
- Active dispatch list for verified responders
- Accept/reject dispatches with automatic incident status transitions
- Arrival and resolution tracking
- Victim notification at each stage

### Tier-Based Access Control
- Granular data access per trust tier
- Automatic filtering of incident data, medical profiles, evidence, and camera feeds based on responder tier
- Middleware-enforced authorization on all responder endpoints

### Medical Profile & Emergency Contacts
- Create and update medical information (blood type, conditions, medications)
- Tier-gated medical profile access for responders
- Emergency contacts management (max 10)
- SMS notification to emergency contacts during SOS

### Safety Settings
- Shake detection, voice activation, and AI fall detection toggles
- Per-user safety trigger configuration

### Evidence Management
- Upload evidence recordings with encryption hash references
- List evidence per incident (tier-filtered)
- Download evidence (T1 only)

### Notifications
- Push notifications via Firebase Cloud Messaging
- Device token registration and unregistration
- Automatic push on dispatch acceptance, arrival, and resolution

### SMS Alerts
- Twilio integration for SOS alert SMS
- Emergency contact notification with Google Maps link

### Security & Middleware
- Helmet security headers
- CORS configuration
- Rate limiting (login, SOS trigger, password reset, responder registration)
- Zod request validation on all mutating endpoints
- Global error handling with Sentry integration
- Request logging with request duration

## Tech Stack

| Category | Technology |
|----------|------------|
| Language | JavaScript (Node.js) |
| Framework | Express 4.21 |
| Database | MongoDB 8.x (via Mongoose 8.x) |
| Authentication | bcryptjs 2.4 + JSON Web Tokens (jsonwebtoken 9.0) |
| Validation | Zod 3.24 |
| Logging | Winston 3.17 + Morgan |
| Push Notifications | Firebase Admin 12.7 |
| SMS | Twilio 5.4 |
| Error Tracking | Sentry Node 8.53 |
| Rate Limiting | express-rate-limit 7.4 |
| Security | Helmet 8.0 + CORS |
| Testing | Jest 30.4 + mongodb-memory-server 10.4 |
| Dev Server | Nodemon 3.1 |

## Project Structure

```
backend/
├── src/
│   ├── app.js                 # Express app setup, middleware, route mounting
│   ├── server.js              # Entry point — connects DB and starts server
│   ├── config/
│   │   └── db.js              # MongoDB connection via Mongoose
│   ├── controllers/           # Route handlers (9 files)
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── incidentController.js
│   │   ├── medicalController.js
│   │   ├── contactController.js
│   │   ├── responderController.js
│   │   ├── dispatchController.js
│   │   ├── evidenceController.js
│   │   └── safetySettingsController.js
│   ├── models/                # Mongoose schemas (11 files)
│   │   ├── User.js
│   │   ├── MedicalProfile.js
│   │   ├── EmergencyContact.js
│   │   ├── Incident.js
│   │   ├── IncidentEvent.js
│   │   ├── ResponderProfile.js
│   │   ├── ResponderAssignment.js
│   │   ├── ResponderVerification.js
│   │   ├── EvidenceRecording.js
│   │   ├── SafetySetting.js
│   │   └── DeviceToken.js
│   ├── routes/                # Express route definitions (10 files)
│   │   ├── auth.js
│   │   ├── users.js
│   │   ├── incidents.js
│   │   ├── medicalProfile.js
│   │   ├── contacts.js
│   │   ├── responders.js
│   │   ├── dispatches.js
│   │   ├── evidence.js
│   │   ├── notifications.js
│   │   └── safetySettings.js
│   ├── middleware/            # Express middleware (6 files)
│   │   ├── auth.js            # JWT verification (auth + optionalAuth)
│   │   ├── errorHandler.js    # Global error handler with Sentry
│   │   ├── logger.js          # HTTP request logger
│   │   ├── rateLimiter.js     # Rate limiters for auth, SOS, registration
│   │   ├── tierAccess.js      # Responder verification + tier enforcement
│   │   └── validate.js        # Zod schema validation middleware
│   ├── services/              # Business logic (6 files)
│   │   ├── authService.js     # Registration, login, token generation
│   │   ├── incidentService.js # SOS dispatch, responder matching, notifications
│   │   ├── dispatchService.js # Accept/reject/arrive/resolve workflow
│   │   ├── notificationService.js # Firebase push notifications
│   │   ├── smsService.js      # Twilio SMS alerts
│   │   └── tierAccessService.js # Tier enforcement and data filtering
│   └── utils/                 # Shared utilities (5 files)
│       ├── errors.js          # Custom error classes
│       ├── logger.js          # Winston logger configuration
│       ├── response.js        # Standardized JSON response helpers
│       ├── tierAccess.js      # Tier permission matrix and filtering
│       └── validation.js      # Zod schemas for all endpoints
├── test/
│   ├── globalSetup.js         # mongodb-memory-server + env setup
│   ├── globalTeardown.js      # Stop in-memory MongoDB
│   ├── setup.js               # Per-suite setup/teardown
│   ├── helpers/
│   │   └── mongo.js           # Test DB connect/clear/disconnect
│   ├── controllers/
│   │   └── authController.test.js
│   ├── middleware/
│   │   ├── auth.test.js
│   │   ├── errorHandler.test.js
│   │   └── validate.test.js
│   ├── models/
│   │   ├── user.test.js
│   │   └── incident.test.js
│   ├── services/
│   │   ├── authService.test.js
│   │   └── incidentService.test.js
│   └── utils/
│       ├── errors.test.js
│       └── tierAccess.test.js
├── .env.example               # Environment variable template
├── .gitignore
└── package.json
```

## Prerequisites

- **Node.js** 18.x or later
- **npm** 9.x or later
- **MongoDB** 6.x+ (local or Atlas) — or use the in-memory test server
- **Twilio account** (optional — for SMS alerts)
- **Firebase project** (optional — for push notifications)
- **Sentry DSN** (optional — for error tracking)

## Installation

```bash
# 1. Clone the repository
git clone <repository-url>
cd zivalo-backend

# 2. Install dependencies
npm install

# 3. Copy environment variables and edit
cp .env.example .env

# 4. Start the development server
npm run dev
```

The server starts on `http://localhost:4000` with a health check at `GET /health`.

## Environment Variables

| Variable | Required | Description | Default |
|----------|----------|-------------|---------|
| `PORT` | No | Server port | `4000` |
| `NODE_ENV` | No | Environment (`development`, `production`, `test`) | `development` |
| `MONGODB_URI` | Yes | MongoDB connection string | `mongodb://localhost:27017/zivalo` |
| `JWT_SECRET` | Yes | Access token signing key | — |
| `JWT_REFRESH_SECRET` | Yes | Refresh token signing key | — |
| `LOG_LEVEL` | No | Winston log level | `debug` (dev), `info` (prod) |
| `LOG_FILE` | No | File log path (optional) | — |
| `SENTRY_DSN` | No | Sentry DSN for error tracking | — |
| `SENTRY_TRACES_SAMPLE_RATE` | No | Sentry trace sampling rate | `0.1` |
| `TWILIO_ACCOUNT_SID` | No | Twilio account SID for SMS | — |
| `TWILIO_AUTH_TOKEN` | No | Twilio auth token | — |
| `TWILIO_PHONE_NUMBER` | No | Twilio sender phone number | — |
| `FIREBASE_SERVICE_ACCOUNT_JSON` | No | Firebase service account JSON (single line) | — |

## Configuration

All configuration is via environment variables loaded from `.env` by `dotenv`. See `.env.example` for the full template.

## Database

**Engine:** MongoDB 8.x via Mongoose 8.x ODM

**Connection:** Configured in `src/config/db.js`. Falls back to `mongodb://localhost:27017/zivalo` if `MONGODB_URI` is not set.

**Models:** 11 Mongoose models with indexes on frequently queried fields:

| Model | Collection | Key Indexes |
|-------|-----------|-------------|
| `User` | `users` | `email` (unique, sparse), `phone` (unique, sparse) |
| `MedicalProfile` | `medicalprofiles` | `userId` (unique) |
| `EmergencyContact` | `emergencycontacts` | `userId` |
| `Incident` | `incidents` | `userId + createdAt`, `status + lat + lng` |
| `IncidentEvent` | `incicdents` | `incidentId + timestamp` |
| `ResponderProfile` | `responderprofiles` | `userId` (unique), `verificationStatus + isAvailable` |
| `ResponderAssignment` | `responderassignments` | `incidentId`, `responderId + status` |
| `ResponderVerification` | `responderverifications` | — |
| `EvidenceRecording` | `evidencerecordings` | `incidentId` |
| `SafetySetting` | `safetysettings` | `userId` (unique) |
| `DeviceToken` | `devicetokens` | `userId`, `pushToken` (unique) |

**Migrations:** No migration system is configured. Mongoose schema changes are applied on application start via schema synchronization. In production, you should implement a migration strategy (e.g., `migrate-mongoose`).

## API Documentation

All endpoints are prefixed with `/api/v1`. Authentication is via `Authorization: Bearer <token>` header unless noted.

### Health

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/health` | No | Server health check |

### Authentication

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/v1/auth/register` | No | Register new user |
| POST | `/api/v1/auth/login` | No | Login with email/phone and password |
| POST | `/api/v1/auth/refresh` | No | Refresh JWT tokens |
| POST | `/api/v1/auth/logout` | Yes | Invalidate session |

**Register request:**
```json
{
  "fullName": "Jane Doe",
  "email": "jane@example.com",
  "phone": "+2348012345678",
  "password": "MyPass123!"
}
```

**Login request:**
```json
{
  "email": "jane@example.com",
  "password": "MyPass123!"
}
```

**Success response:**
```json
{
  "status": "success",
  "data": {
    "user": { "fullName": "Jane Doe", "email": "jane@example.com", ... },
    "accessToken": "eyJ...",
    "refreshToken": "eyJ..."
  },
  "message": "Registration successful"
}
```

### Users

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/v1/users/me` | Yes | Get current user profile |
| PUT | `/api/v1/users/me` | Yes | Update profile (fullName, address, landmark) |
| DELETE | `/api/v1/users/me` | Yes | Delete account |
| GET | `/api/v1/users/:userId` | Yes | Get user by ID |

### Medical Profile

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/v1/medical-profile` | Yes | Get own medical profile |
| PUT | `/api/v1/medical-profile` | Yes | Create or update medical profile |
| GET | `/api/v1/medical-profile/:userId` | Yes + Responder | Get user medical profile (tier-gated) |

**Update request:**
```json
{
  "age": 28,
  "bloodType": "O+",
  "conditions": "Asthma",
  "medications": "Ventolin inhaler"
}
```

### Emergency Contacts

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/v1/contacts` | Yes | List emergency contacts |
| POST | `/api/v1/contacts` | Yes | Add contact (max 10) |
| PUT | `/api/v1/contacts/:id` | Yes | Update contact |
| DELETE | `/api/v1/contacts/:id` | Yes | Remove contact |

### Safety Settings

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/v1/safety-settings` | Yes | Get safety trigger toggles |
| PUT | `/api/v1/safety-settings` | Yes | Update safety trigger toggles |

### Incidents

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/v1/incidents` | Yes | Trigger SOS incident (rate-limited: 3/hour) |
| GET | `/api/v1/incidents/:id` | Optional | Get incident details (tier-filtered for responders) |
| PUT | `/api/v1/incidents/:id/resolve` | Yes | Resolve own incident |
| PUT | `/api/v1/incidents/:id/panic-lock` | Yes | Toggle panic lock |
| GET | `/api/v1/incidents/:id/events` | Yes | Get incident timeline events |

**SOS trigger request:**
```json
{
  "triggerType": "manual",
  "latitude": 6.5244,
  "longitude": 3.3792,
  "locationName": "Lekki Phase 1"
}
```

### Dispatches

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/v1/dispatches` | Yes + Responder | List active dispatches |
| POST | `/api/v1/dispatches/:id/accept` | Yes + Responder | Accept dispatch |
| POST | `/api/v1/dispatches/:id/reject` | Yes + Responder | Reject/pass dispatch |
| PUT | `/api/v1/dispatches/:id/arrived` | Yes + Responder | Mark arrived on scene |
| PUT | `/api/v1/dispatches/:id/resolve` | Yes + Responder | Mark incident resolved |

### Responders

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/v1/responders/register` | Yes | Submit responder credentials (rate-limited: 1/week) |
| POST | `/api/v1/responders/:id/verify` | Yes | Verify responder (admin) |
| GET | `/api/v1/responders/:id` | Yes | Get responder profile |

**Registration request:**
```json
{
  "profession": "Police Officer",
  "organization": "Nigeria Police Force",
  "badgeNumber": "NPF-12345",
  "operatingRegion": "Lagos"
}
```

### Evidence

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/v1/evidence` | Yes | Upload evidence recording |
| GET | `/api/v1/evidence/:incidentId` | Yes + Responder | List evidence (tier-filtered) |
| GET | `/api/v1/evidence/:id/download` | Yes + T1 Responder | Download evidence |

### Notifications

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/v1/notifications/register` | Yes | Register device for push notifications |
| DELETE | `/api/v1/notifications/unregister` | Yes | Unregister device |

**Register request:**
```json
{
  "pushToken": "fcm_token_abc123",
  "deviceType": "android"
}
```

### Response Format

**Success:**
```json
{
  "status": "success",
  "data": {},
  "message": "Operation completed"
}
```

**Error:**
```json
{
  "status": "error",
  "code": "VALIDATION_ERROR",
  "message": "Invalid request data",
  "errors": [
    { "field": "email", "message": "Invalid email format" }
  ]
}
```

### Status Codes

| Code | Description |
|------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Validation Error |
| 401 | Unauthorized |
| 403 | Forbidden (insufficient tier) |
| 404 | Not Found |
| 409 | Conflict (duplicate) |
| 429 | Rate Limited |
| 500 | Internal Server Error |

## Authentication & Authorization

### JWT Token Strategy

- **Access token:** 15-minute expiry, signed with `JWT_SECRET`
- **Refresh token:** 7-day expiry, signed with `JWT_REFRESH_SECRET`
- Both tokens are issued on register and login
- Refresh endpoint accepts a valid refresh token and returns a new access/refresh pair
- Tokens are sent in the `Authorization: Bearer <token>` header

### Trust Tier Model

Three trust tiers control responder access to victim data:

| Tier | Role | Access |
|------|------|--------|
| T1 | Government Dispatch (Police, EMT, Fire, FRSC, NSCDC) | Full GPS trail, front/rear cameras, live audio, medical profile, emergency contacts, evidence download |
| T2 | Private Security (Licensed firms, gated guards) | Current GPS pin, rear camera, live audio, victim photo, basic medical (blood type, age). No front camera, full medical, or evidence download |
| T3 | NGO/Community (Red Cross, volunteers) | Proximity pin and incident details only |

### Authorization Middleware

- `auth` — Required on all authenticated routes; validates JWT and attaches `req.user` and `req.userId`
- `optionalAuth` — Attaches user if token present, continues without error if absent (used for public incident viewing)
- `requireResponder` — Verifies the user has a verified responder profile; attaches `req.responder` and `req.responderTier`
- `requireTier(...tiers)` — Restricts access to specified tier levels

## Error Handling

### Custom Error Classes

All in `src/utils/errors.js`:

| Class | Status Code | Code |
|-------|-------------|------|
| `AppError` | — | Base class |
| `ValidationError` | 400 | `VALIDATION_ERROR` |
| `UnauthorizedError` | 401 | `UNAUTHORIZED` |
| `ForbiddenError` | 403 | `FORBIDDEN` |
| `NotFoundError` | 404 | `NOT_FOUND` |
| `ConflictError` | 409 | `CONFLICT` |

### Global Error Handler

The `errorHandler` middleware in `src/middleware/errorHandler.js` handles:

- Operational errors (custom error classes) — returned with appropriate status code
- Mongoose validation errors — mapped to 400 with field-level messages
- MongoDB duplicate key errors (code 11000) — mapped to 409
- Mongoose CastError (invalid ObjectId) — mapped to 400
- Unhandled errors — logged, sent to Sentry (if configured), and returned as 500

## Logging

Uses **Winston** with configurable log levels:

| Level | Usage |
|-------|-------|
| `error` | Unhandled errors and failures |
| `warn` | Operational errors, configuration warnings |
| `info` | Server start, service initialization |
| `http` | HTTP request summary (method, url, status, duration) |
| `debug` | Detailed debug information |

**Console output** (development): color-coded with timestamp and level prefix
**File transport** (optional): enabled when `LOG_FILE` is set, with 10 MB rotation and 5-file retention
**JSON format** (production): structured JSON output for log aggregation

## Running Tests

The test suite uses **Jest** with **mongodb-memory-server** for an isolated database per test run.

```bash
# Run all tests
npm test

# Watch mode
npm run test:watch

# With coverage
npm run test:coverage
```

Test files match the pattern `**/test/**/*.test.js`. Coverage is collected from all `src/` files except `server.js` and `app.js`.

**Test structure:**
- `test/globalSetup.js` — starts in-memory MongoDB, sets test env variables
- `test/globalTeardown.js` — stops in-memory MongoDB
- `test/setup.js` — per-suite connect/clear/disconnect
- 11 test files across controllers, middleware, models, services, and utils

## Build & Deployment

### Development

```bash
npm run dev
```

Uses `nodemon` for automatic restarts on file changes.

### Production

```bash
npm start
```

No build step is required. The project runs directly with Node.js.

### Docker

No Dockerfile or docker-compose configuration is present in the repository.

### CI/CD

No CI/CD configuration files are present in the repository.

## Development Guidelines

### Adding a New Route

1. Add a Zod validation schema in `src/utils/validation.js` if the endpoint accepts a body
2. Create controller functions in a new file under `src/controllers/`
3. Create route definitions in a new file under `src/routes/`
4. Mount the route in `src/app.js` with `app.use('/api/v1/<resource>', router)`
5. Write tests in `test/` following the existing pattern

### Adding a New Model

1. Create a Mongoose schema in `src/models/`
2. Add appropriate indexes for query patterns
3. Export with `module.exports = mongoose.model('Name', schema)`

### Adding Middleware

1. Create the middleware function in `src/middleware/`
2. Apply at the route level (`router.get('/', auth, myMiddleware, controller)`)
3. Write tests in `test/middleware/`

### Adding a Service

1. Create the service module in `src/services/`
2. Import and use in controllers
3. Write tests in `test/services/`

### Writing Tests

- Place tests in the appropriate subdirectory under `test/`
- Use the test helpers from `test/helpers/mongo.js` for database operations
- Follow the existing patterns (mock `req`/`res`/`next` for controller tests, use `mongodb-memory-server` for integration tests)

## Troubleshooting

| Problem | Solution |
|---------|----------|
| MongoDB connection failure | Verify `MONGODB_URI` in `.env` and that MongoDB is running |
| JWT errors | Ensure `JWT_SECRET` and `JWT_REFRESH_SECRET` are set in `.env` |
| SMS not sending | Check Twilio credentials are set. The service logs a warning and continues without them |
| Push notifications not sending | Check `FIREBASE_SERVICE_ACCOUNT_JSON` is set. The service logs a warning and continues without it |
| Rate limiting during development | Rate limits are configured per endpoint. Reduce limits in `src/middleware/rateLimiter.js` for testing |
| Port already in use | Change `PORT` in `.env` or kill the existing process |
| Tests hanging | Run with `--forceExit` (already configured in test scripts) |

## Known Limitations

- No WebSocket/real-time support — incidents and dispatches rely on push notifications for real-time updates
- No file upload endpoint — evidence `storageUrl` is accepted as a string but no actual file upload handler exists
- No geospatial queries — `findNearbyResponders` returns all verified responders without distance filtering
- No database migration system — schema changes are applied implicitly
- No CI/CD pipeline configured
- No Docker containerization
- Limited test coverage — 11 test files exist but do not cover all controllers and services

## Future Improvements

- Add WebSocket (Socket.io) support for real-time incident and dispatch updates
- Implement geospatial queries with MongoDB `$near` for proximity-based responder matching
- Add file upload endpoint with multipart support for evidence recordings and responder ID cards
- Implement a database migration system (e.g., `migrate-mongoose`)
- Add CI/CD pipeline with GitHub Actions
- Add Docker and docker-compose for local development
- Expand test coverage to all controllers and services
- Add rate limiting headers to all responses
- Implement email notifications for registration and verification
- Add admin endpoints for user management and reporting
- Add request ID tracing for debugging across services

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/my-feature`)
3. Commit changes with clear, descriptive messages
4. Run tests (`npm test`) and ensure they pass
5. Push the branch and open a pull request

Code style is enforced with ESLint. Run `npm run lint` before committing.

## License

No license file was found in the repository.
