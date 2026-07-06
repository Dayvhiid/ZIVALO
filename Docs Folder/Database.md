# Database — Zivalo

## Current Status

**No database exists in the current codebase.** Zivalo is a frontend-only application with all data mocked/hardcoded. There is no SQLite, PostgreSQL, Firebase, MongoDB, AsyncStorage, or any other persistence layer implemented.

## Expected Database Schema (Inferred from Application Logic)

Based on the application's domain model and data structures defined in the TypeScript interfaces, the following database schema is anticipated for a production implementation:

```mermaid
erDiagram
    User ||--o{ EmergencyContact : has
    User ||--o{ Incident : triggers
    User ||--o{ MedicalProfile : has
    User ||--|| ResponderProfile : may-have
    Incident ||--o{ IncidentEvent : contains
    Incident ||--o{ ResponderAssignment : assigned-to
    ResponderProfile ||--o{ ResponderAssignment : accepts
    ResponderProfile ||--o{ ResponderVerification : undergoes

    User {
        string id PK
        string fullName
        string email
        string phone
        string passwordHash
        string address
        string landmark
        string role "civilian | responder"
        datetime createdAt
        datetime updatedAt
    }

    MedicalProfile {
        string id PK
        string userId FK
        int age
        string bloodType
        string conditions
        string medications
        datetime updatedAt
    }

    EmergencyContact {
        string id PK
        string userId FK
        string name
        string phone
        string relation
        int priority
    }

    Incident {
        string id PK
        string userId FK
        string status "Active | Responding | Resolved"
        string triggerType "manual | shake | voice | fall"
        float latitude
        float longitude
        string locationName
        datetime createdAt
        datetime resolvedAt
    }

    IncidentEvent {
        string id PK
        string incidentId FK
        string eventType
        string title
        string description
        string status "done | pending | error"
        json metadata
        datetime timestamp
    }

    ResponderProfile {
        string id PK
        string userId FK
        string profession
        string organization
        string badgeNumber
        string operatingRegion
        int trustTier "1 | 2 | 3"
        string verificationStatus "pending | verified | rejected"
        datetime createdAt
    }

    ResponderVerification {
        string id PK
        string responderId FK
        string documentType
        string documentUrl
        string verifiedBy
        datetime verifiedAt
    }

    ResponderAssignment {
        string id PK
        string incidentId FK
        string responderId FK
        string status "en-route | arrived | resolved"
        datetime acceptedAt
        datetime resolvedAt
    }

    DeviceToken {
        string id PK
        string userId FK
        string pushToken
        string deviceType "ios | android | web"
        datetime createdAt
    }

    SafetySetting {
        string id PK
        string userId FK
        boolean shakeEnabled
        boolean voiceEnabled
        boolean aiFallEnabled
        datetime updatedAt
    }

    EvidenceRecording {
        string id PK
        string incidentId FK
        string type "video_front | video_rear | audio"
        string encryptionHash
        string storageUrl
        datetime recordedAt
    }
```

## Data Flow (Planned)

```
User Registration
    │
    ▼
┌──────────────────┐
│  Users table     │
│  MedicalProfile  │
│  EmergencyContact│
│  SafetySetting   │
└──────────────────┘
        │
    SOS Trigger
        │
        ▼
┌──────────────────┐
│  Incident (CREATED)│
└──────────────────┘
        │
        ▼
┌──────────────────┐
│  IncidentEvent   │  ← AES-256 encryption, SMS dispatch
│  EvidenceRecord  │  ← Camera/audio recordings
└──────────────────┘
        │
    Responder Accepts
        │
        ▼
┌──────────────────┐
│  ResponderAssign │
│  Incident→Respond │
└──────────────────┘
        │
    Incident Resolved
        │
        ▼
┌──────────────────┐
│  Incident status │  ← "Resolved"
│  Evidence        │  ← Encrypted, stored in legal vault
└──────────────────┘
```

## Notes

- **No database is currently implemented.** The tables above represent the inferred schema based on the application's data model.
- The application currently stores all data in React component state (`useState`) with hardcoded mock values.
- A production implementation would require a backend service (e.g., Supabase, Firebase, or a custom API) connected to a database.
- The incident timeline references SHA-256 hashing and AES-256 encryption, suggesting an immutable evidence chain.
