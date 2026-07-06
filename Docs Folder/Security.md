# Security — Zivalo

## Current Status

**No security mechanisms are implemented in the current codebase.** The application is a frontend-only prototype with no authentication, no data encryption at rest, no network security, and no secrets management.

## Security Concerns in Current Codebase

### 1. No Authentication
- There is no user login or session management
- Any user can access all screens without verification
- The responder verification flow is entirely client-side and can be bypassed

### 2. Mock Data Exposure
- Hardcoded personal information (names, phone numbers, addresses, medical conditions) in source code
- Example (`src/app/profile.tsx:10-23`):
  ```typescript
  const [profile, setProfile] = useState({
    fullName: 'Oluwatoyin Michael',
    phone: '+234 810 555 1234',
    bloodType: 'AB+',
    conditions: 'Asthma, Penicillin Allergy',
    address: 'Plot 410, Constitution Avenue, Central Business District',
  });
  ```

### 3. No Input Validation
- No sanitization or validation of user inputs
- TextInput fields accept arbitrary input without constraints
- No XSS prevention (web platform)

### 4. No Data Encryption
- No encryption at rest (no persistent storage)
- No encryption in transit (no network communication)
- The "AES-256" and "SHA-256" references in the incident timeline are purely cosmetic/mock

### 5. Insecure Data Flow
- All data is in component state in plain text
- No secure storage (Keychain/Keystore) is used
- No data obfuscation

## Inferred Security Architecture (Planned)

### Authentication
```
┌─────────────────────────────────────────────┐
│           Planned Security Layer             │
├─────────────────────────────────────────────┤
│  • JWT-based authentication (access +       │
│    refresh tokens)                          │
│  • Refresh tokens stored in platform        │
│    secure storage (iOS Keychain /           │
│    Android Keystore)                        │
│  • Biometric authentication option          │
│    for SOS trigger confirmation             │
└─────────────────────────────────────────────┘
```

### Authorization
- Tier-based access control (T1/T2/T3) enforced server-side
- All victim data access requires valid JWT with appropriate tier claims
- Resource-level permissions matrix

### Input Validation
| Location | Validation Needed |
|----------|------------------|
| Medical profile form | Validate age range, phone format, blood type format |
| Responder registration | Validate badge format, org name, phone format |
| Contact form | Validate phone format, name length, prevent duplicates |
| All TextInputs | Sanitize input, prevent XSS (React Native handles most on native, but web needs attention) |

### Rate Limiting (Planned)
| Endpoint | Limit | Window |
|----------|-------|--------|
| SOS Trigger | 3 per hour | Rolling |
| Login | 5 attempts | 15 minutes |
| Password Reset | 3 per day | Rolling |
| Responder Registration | 1 per week | Rolling |

### Password Hashing (Planned)
- Algorithm: bcrypt with cost factor 12
- No plaintext password storage
- Password strength requirements: min 8 chars, at least 1 uppercase, 1 number, 1 special character

### Secrets Management
| Secret | Location | Status |
|--------|----------|--------|
| JWT Secret | `.env` → EAS Secrets | Not configured |
| API Keys | `.env` → EAS Secrets | Not configured |
| Encryption Keys | Platform Keychain/Keystore | Not configured |

### Common Attack Protections (Planned)

| Protection | Implementation |
|------------|---------------|
| XSS | React Native handles most XSS on native; web needs Content-Security-Policy headers |
| CSRF | Use SameSite cookies + CSRF tokens for web |
| Man-in-the-Middle | HTTPS enforcement, certificate pinning for mobile |
| Replay Attacks | JWT short expiry (15 min) + nonce for SOS trigger |
| Brute Force | Rate limiting + account lockout after 5 failed attempts |
| Data Injection | Input sanitization + parameterized queries (backend) |
| Insecure Direct Object Reference | Validate user owns resource or has tier access |

### Evidence Encryption (Planned)
The application references cryptographic evidence handling:
- **AES-256** encryption for recorded evidence files
- **SHA-256** hashing for evidence integrity verification
- Encrypted evidence stored in secure object storage
- Immutable evidence chain with hash-linked blocks

### Security Recommendations

1. **Remove all hardcoded personal data** from source code before any production deployment
2. **Implement a proper backend** with server-side authentication and authorization
3. **Use platform secure storage** (expo-secure-store) for any sensitive tokens
4. **Add HTTPS enforcement** and certificate pinning for API communication
5. **Implement proper rate limiting** on SOS triggers to prevent false dispatch flooding
6. **Add input validation** on all user-facing forms
7. **Audit the responder verification process** — current client-side verification is trivially bypassed
8. **Implement data encryption at rest** on mobile devices (expo-local-authentication + expo-secure-store)
9. **Use a crash/error reporting service** (Sentry) with privacy controls
10. **Regular security audits** of tier access control implementation
