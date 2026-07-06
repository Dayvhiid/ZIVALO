# Backend — Zivalo

## Current Status

**A backend server exists in the `backend/` directory.** It is a Node.js/Express REST API with MongoDB (Mongoose) for data persistence. All controllers, services, models, middleware, routes, and utilities have been implemented.

## Backend Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Zivalo Backend                             │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────────────┴─────────────────────────────────┐  │
│  │              REST API (Node.js/Express)                 │  │
│  ├───────────────────────────────────────────────────────┤  │
│  │  Auth       │  Users   │  Incidents  │  Evidence      │  │
│  │  Controller │  Controller │  Controller│  Controller  │  │
│  ├───────────────────────────────────────────────────────┤  │
│  │  Responder  │  Dispatch │  Medical    │ Notifications  │  │
│  │  Controller │  Controller │  Controller│ Controller   │  │
│  └───────┬───────────────────────────────────────────────┘  │
│          │                                                    │
│  ┌───────┴───────────────────────────────────────────────┐  │
│  │                    Service Layer                        │  │
│  │  AuthService │ DispatchService │ IncidentService       │  │
│  │  NotificationService │ SMSService │ TierAccessService  │  │
│  └───────┬───────────────────────────────────────────────┘  │
│          │                                                    │
│  ┌───────┴───────────────────────────────────────────────┐  │
│  │              Mongoose Models (Data Layer)               │  │
│  │  User │ Incident │ EmergencyContact │ MedicalProfile   │  │
│  │  ResponderProfile │ ResponderAssignment │ IncidentEvent │  │
│  │  EvidenceRecording │ SafetySetting │ DeviceToken       │  │
│  │  ResponderVerification                                  │  │
│  └───────┬───────────────────────────────────────────────┘  │
│          │                                                    │
│  ┌───────┴───────────────────────────────────────────────┐  │
│  │                    Database (MongoDB)                   │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              External Services                          │  │
│  │  ┌──────────┐ ┌──────────┐ ┌────────┐ ┌──────────┐  │  │
│  │  │ SMS      │ │ Push     │ │ Email  │ │ Sentry   │  │  │
│  │  │ (Twilio) │ │ (Firebase)│ │        │ │ (Errors) │  │  │
│  │  └──────────┘ └──────────┘ └────────┘ └──────────┘  │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## Tech Stack

| Layer | Technology |
|-------|------------|
| Runtime | Node.js |
| Framework | Express 4.x |
| Database | MongoDB via Mongoose 8.x |
| Auth | bcryptjs + JSON Web Tokens (jsonwebtoken) |
| Validation | Zod 3.x |
| Logging | Winston + Morgan |
| SMS | Twilio |
| Push Notifications | Firebase Admin |
| Error Tracking | Sentry |
| Testing | Jest + mongodb-memory-server |

## Controllers

All controllers are in `backend/src/controllers/`:

| Controller | File | Responsibilities | Status |
|------------|------|------------------|--------|
| AuthController | `authController.js` | Register, login, refresh token, logout | Implemented |
| UserController | `userController.js` | CRUD user profile | Implemented |
| IncidentController | `incidentController.js` | Create (SOS trigger), get, resolve incident, panic lock | Implemented |
| MedicalController | `medicalController.js` | CRUD medical profile (tier-gated access) | Implemented |
| ContactController | `contactController.js` | CRUD emergency contacts | Implemented |
| ResponderController | `responderController.js` | Register as responder, verify, get profile | Implemented |
| DispatchController | `dispatchController.js` | List dispatches, accept/reject, update status | Implemented |
| EvidenceController | `evidenceController.js` | Upload evidence, list, download (tier-gated) | Implemented |
| SafetySettingsController | `safetySettingsController.js` | Get/update safety trigger settings | Implemented |

## Models

All Mongoose models are in `backend/src/models/`:

| Model | File | Description |
|-------|------|-------------|
| User | `User.js` | Full name, email, phone, bcrypt password hash, role, verification status |
| MedicalProfile | `MedicalProfile.js` | Age, blood type, conditions, medications |
| EmergencyContact | `EmergencyContact.js` | Name, phone, relation, priority |
| Incident | `Incident.js` | Status, trigger type, GPS coordinates, panic lock |
| IncidentEvent | `IncidentEvent.js` | Event type, title, description, status, metadata |
| ResponderProfile | `ResponderProfile.js` | Profession, organization, badge, trust tier, verification status |
| ResponderAssignment | `ResponderAssignment.js` | Incident/responder link, status, timestamps |
| ResponderVerification | `ResponderVerification.js` | Document type/URL, verified by |
| EvidenceRecording | `EvidenceRecording.js` | Type (video/audio), encryption hash, storage URL |
| SafetySetting | `SafetySetting.js` | Shake/voice/AI fall toggles |
| DeviceToken | `DeviceToken.js` | Push token, device type |

## Service Layer

All services are in `backend/src/services/`:

| Service | File | Responsibilities |
|---------|------|------------------|
| AuthService | `authService.js` | Password hashing (bcrypt), JWT generation/validation, duplicate checking |
| IncidentService | `incidentService.js` | SOS dispatch logic, incident lifecycle, timeline events |
| DispatchService | `dispatchService.js` | Dispatch acceptance/rejection, status transitions, victim notifications |
| TierAccessService | `tierAccessService.js` | Enforce trust tier permissions on all data access |
| NotificationService | `notificationService.js` | Firebase Cloud Messaging push notifications |
| SMSService | `smsService.js` | Twilio SMS gateway integration |

## Middleware

All middleware is in `backend/src/middleware/`:

| Middleware | File | Purpose |
|------------|------|---------|
| `auth` | `auth.js` | Validate JWT, attach user to request (`auth` + `optionalAuth`) |
| `tierAccess` | `tierAccess.js` | Check responder trust tier for resource access |
| `rateLimiter` | `rateLimiter.js` | Rate limiting on auth endpoints (express-rate-limit) |
| `validate` | `validate.js` | Request body validation using Zod schemas |
| `errorHandler` | `errorHandler.js` | Global error handling with standardized error responses |
| `logger` | `logger.js` | Request logging (Morgan + Winston) |

## Database

- **Database:** MongoDB (via Mongoose 8.x)
- **Connection:** `backend/src/config/db.js` — connects via `MONGODB_URI` env var
- **Test database:** mongodb-memory-server used in test setup

## API Routes

All routes are defined in `backend/src/routes/` and mounted in `backend/src/app.js` under `/api/v1/`:

| Route File | Path |
|------------|------|
| `auth.js` | `/api/v1/auth` |
| `users.js` | `/api/v1/users` |
| `medicalProfile.js` | `/api/v1/medical-profile` |
| `contacts.js` | `/api/v1/contacts` |
| `safetySettings.js` | `/api/v1/safety-settings` |
| `incidents.js` | `/api/v1/incidents` |
| `dispatches.js` | `/api/v1/dispatches` |
| `responders.js` | `/api/v1/responders` |
| `evidence.js` | `/api/v1/evidence` |
| `notifications.js` | `/api/v1/notifications` |

## Validation

Input validation uses **Zod** schemas defined in `backend/src/utils/validation.js`:

```javascript
// Example — incident creation schema
const createIncidentSchema = z.object({
  triggerType: z.enum(['manual', 'shake', 'voice', 'fall']),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  locationName: z.string().optional(),
});
```

## Business Logic

### SOS Dispatch Flow
1. Validate incoming incident data via Zod schema
2. Create incident record with "Active" status
3. Log incident event to timeline
4. SMS dispatch to emergency services via Twilio (when configured)
5. Push notifications to nearby verified responders via Firebase
6. Notify emergency contacts
7. Update incident timeline with events

### Responder Dispatch Flow
1. Responder views active dispatches from nearby incidents
2. Responder can accept or reject a dispatch
3. On accept: assignment status changes to "en-route", incident status to "Responding"
4. On reject: assignment is removed, next responder is eligible
5. On arrival: status changes to "arrived"
6. On resolution: status changes to "resolved", incident marked "Resolved"
7. Victim receives push notifications at each stage

### Tier Access Enforcement
```javascript
function canAccessResource(responderTier, resourceType) {
  const tierAccess = {
    'gps_trail': [1],
    'video_front': [1],
    'video_rear': [1, 2],
    'audio_live': [1, 2],
    'medical_profile': [1, 2],
    'emergency_contacts': [1],
    'evidence_download': [1],
    'proximity_pin': [1, 2, 3],
    'victim_photo': [1, 2],
  };
  return (tierAccess[resourceType] || []).includes(responderTier);
}
```

## Testing

- **Test runner:** Jest
- **Test database:** mongodb-memory-server (isolated per test run)
- **Test structure:** `backend/test/` with subdirectories for controllers, models, services, middleware, utils
- **Setup files:** `backend/test/globalSetup.js` and `backend/test/globalTeardown.js`
- Run tests: `npm test` (from `backend/` directory)

## Running the Backend

```bash
cd backend
cp .env.example .env    # Edit with your MongoDB URI and secrets
npm install
npm run dev             # Development with nodemon
npm start               # Production
```

## Configuration

All configuration is via environment variables (see `backend/.env.example`):

| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default: 4000) |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Access token signing secret |
| `JWT_REFRESH_SECRET` | Refresh token signing secret |
| `TWILIO_*` | Twilio SMS credentials (optional) |
| `FIREBASE_*` | Firebase credentials (optional) |
| `SENTRY_DSN` | Sentry error tracking (optional) |
