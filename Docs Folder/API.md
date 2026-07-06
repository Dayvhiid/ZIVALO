# API — Zivalo

## Current Status

**No API endpoints exist in the current codebase.** Zivalo is a frontend-only application. All data is local mock data. There are no HTTP requests, no API client configuration, and no server-side code.

## Planned API Endpoints (Inferred from Application Logic)

Based on the application's functionality, the following RESTful API endpoints are anticipated for a production implementation:

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/register` | Register new user account |
| POST | `/api/v1/auth/login` | Login with email/phone and password |
| POST | `/api/v1/auth/refresh` | Refresh JWT access token |
| POST | `/api/v1/auth/logout` | Invalidate current session |
| POST | `/api/v1/auth/reset-password` | Request password reset |
| POST | `/api/v1/auth/verify-email` | Verify email address |

### User Profile

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/users/me` | Get current user profile |
| PUT | `/api/v1/users/me` | Update current user profile |
| DELETE | `/api/v1/users/me` | Delete user account |

### Medical Profile

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/medical-profile` | Get medical profile |
| PUT | `/api/v1/medical-profile` | Create or update medical profile |
| GET | `/api/v1/medical-profile/:userId` | Get medical profile by user ID (responder access, tier-gated) |

### Emergency Contacts

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/contacts` | List emergency contacts |
| POST | `/api/v1/contacts` | Add emergency contact |
| PUT | `/api/v1/contacts/:id` | Update emergency contact |
| DELETE | `/api/v1/contacts/:id` | Remove emergency contact |

### Safety Settings

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/safety-settings` | Get safety trigger settings |
| PUT | `/api/v1/safety-settings` | Update safety trigger settings |

### Incidents

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/incidents` | Trigger new SOS incident |
| GET | `/api/v1/incidents/:id` | Get incident details (tier-gated) |
| PUT | `/api/v1/incidents/:id/resolve` | Mark incident as resolved |
| PUT | `/api/v1/incidents/:id/panic-lock` | Activate panic lock on incident |
| GET | `/api/v1/incidents/:id/events` | Get incident timeline events |

### Responder Dispatch

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/dispatches` | List active dispatches (responder only) |
| POST | `/api/v1/dispatches/:id/accept` | Accept an incident dispatch |
| POST | `/api/v1/dispatches/:id/reject` | Reject/pass an incident dispatch |
| PUT | `/api/v1/dispatches/:id/arrived` | Mark responder as arrived on scene |
| PUT | `/api/v1/dispatches/:id/resolve` | Responder marks incident resolved |

### Responder Registration

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/responders/register` | Submit responder credentials |
| POST | `/api/v1/responders/:id/verify` | Admin verify responder |
| GET | `/api/v1/responders/:id` | Get responder profile |

### Evidence

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/evidence` | Upload evidence recording |
| GET | `/api/v1/evidence/:incidentId` | List evidence for incident (tier-gated) |
| GET | `/api/v1/evidence/:id/download` | Download encrypted evidence (T1 only) |

## Response Format

Standard response envelope:
```json
{
  "status": "success",
  "data": {},
  "message": "Operation completed successfully"
}
```

Error response:
```json
{
  "status": "error",
  "code": "VALIDATION_ERROR",
  "message": "Invalid request data",
  "errors": [
    { "field": "phone", "message": "Phone number is required" }
  ]
}
```

## HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden (insufficient tier) |
| 404 | Not Found |
| 409 | Conflict |
| 429 | Rate Limited |
| 500 | Internal Server Error |

## Authentication

All endpoints except `/api/v1/auth/*` require a Bearer JWT token:

```
Authorization: Bearer <jwt_access_token>
```

## Notes

- The above API specification is **purely inferential** based on application requirements
- No API endpoint has been implemented
- A production backend would need rate limiting, input validation, encryption, and tier-based authorization middleware
