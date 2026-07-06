# Authentication — Zivalo

## Current Status

**No authentication or authorization system is implemented in the current codebase.** There is no login screen, registration screen, JWT handling, session management, or OAuth integration.

The application currently has no user identity concept—all "users" are hardcoded mock data with no session layer.

## Inferred Authentication Flow

Based on the application's user roles and responder verification workflow, the following authentication system is anticipated:

### Registration

```
┌─────────┐     ┌──────────────┐     ┌───────────────┐     ┌──────────────┐
│  User   │────►│  Auth Server │────►│  Email/Phone  │────►│  JWT Issued  │
│  fills  │     │  validates   │     │  Verification │     │  + Profile   │
│  form   │     │  + creates   │     │  Code Sent    │     │  Created     │
└─────────┘     └──────────────┘     └───────────────┘     └──────────────┘
```

- User provides: full name, email, phone, password
- Verification sent to email or phone
- On verification, JWT access + refresh tokens issued
- Initial role: `civilian`

### Login Flow

```
┌─────────┐     ┌──────────────┐     ┌──────────────┐
│  User   │────►│  Validate    │────►│  Issue JWT   │
│  Phone/ │     │  Credentials │     │  Access +    │
│  Email  │     │  + 2FA?      │     │  Refresh     │
│  + PW   │     └──────────────┘     └──────────────┘
└─────────┘
```

- Primary login: phone number + password
- Secondary: email + password
- Optional: OTP/2FA for sensitive actions (SOS trigger, profile changes)

### JWT Token Handling

| Token | Duration | Storage | Purpose |
|-------|----------|---------|---------|
| Access Token | 15 minutes | In-memory/secure storage | API authentication |
| Refresh Token | 7 days | Secure storage (Keychain/Keystore) | Obtain new access tokens |
| Device Token | Permanent | Push notification registration | Silent alerts, dispatch notifications |

### Responder Verification Flow

```
┌──────────┐     ┌─────────────────┐     ┌────────────────┐
│  Civilian│────►│  Submit         │────►│  Pending       │
│  User    │     │  Credentials    │     │  Verification  │
└──────────┘     └─────────────────┘     └───────┬────────┘
                                                  │
                                                  ▼
                                        ┌────────────────┐
                                        │  Admin Review  │
                                        │  + Background  │
                                        │  Check (48-72h)│
                                        └───────┬────────┘
                                                  │
                              ┌───────────────────┼───────────────────┐
                              ▼                   ▼                   ▼
                    ┌─────────────────┐  ┌──────────────┐  ┌────────────────┐
                    │  Verified (T1)  │  │  Verified    │  │  Rejected      │
                    │  Govt Dispatch  │  │  (T2/T3)     │  │                │
                    └─────────────────┘  └──────────────┘  └────────────────┘
```

### Authorization — Tiered Access Control

The system implements a **trust tier** permission model that governs responder access to victim data:

| Tier | Access Level |
|------|-------------|
| **T1 — Government Dispatch** | Full GPS trail, front/rear camera, live audio, medical details, emergency contacts, evidence chain download |
| **T2 — Private Security** | Current GPS pin only, rear camera, live audio, victim photo. No front camera, medical profile, or evidence |
| **T3 — NGO/Community** | General proximity pin and distance only. No cameras, audio, medical profiles, or contacts |
| **Civilian** | Own data only. No access to other users' data |

### Middleware (Anticipated)

```
Request → JWT Validation → Role Check → Tier Check → Resource Access
                              │              │
                              ▼              ▼
                          ┌────────┐   ┌───────────┐
                          │ User   │   │ Tier      │
                          │ exists │   │ sufficient│
                          │ active │   │ for action│
                          └────────┘   └───────────┘
```

### Password Reset (Anticipated)

1. User requests password reset via registered phone/email
2. OTP sent to registered contact method
3. User enters OTP + new password
4. Confirmation: password updated, all sessions invalidated

### Current Mock Implementation Details

The Responder Registration component (`src/components/zivalo/responder-registration.tsx`) simulates the verification flow:

```tsx
// Registration states
type RegistrationStatus = 'Civilian' | 'Pending Verification' | 'Verified Responder';

// State transitions:
// Civilian → (Submit Form) → Pending Verification → (Admin Approve) → Verified Responder
// Verified Responder → (Reset) → Civilian
```

This is a **UI simulation only**. No actual credentials are stored or verified.
