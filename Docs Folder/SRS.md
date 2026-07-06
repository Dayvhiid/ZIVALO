# Software Requirements Specification (SRS) — Zivalo

## 1. Introduction

### 1.1 Purpose

Zivalo is a cross-platform personal safety application that enables individuals in emergency situations to quickly alert verified responders (police, EMT, private security, community volunteers) with real-time location, live video/audio streams, and medical information. The system implements a tiered data access model to protect victim privacy while providing responders with mission-critical information.

### 1.2 Scope

This document describes the functional and non-functional requirements for the Zivalo application, version 1.0.0. The application targets iOS, Android, and Web platforms using the Expo (React Native) framework.

### 1.3 Definitions

| Term | Definition |
|------|------------|
| SOS | Emergency distress signal activation |
| T1/T2/T3 | Trust Tiers governing responder data access |
| NPF | Nigeria Police Force |
| NEMA | National Emergency Management Agency |
| FRSC | Federal Road Safety Corps |
| NSCDC | Nigeria Security and Civil Defence Corps |
| Responder | Verified emergency personnel with tiered access |

## 2. Functional Requirements

### 2.1 SOS Emergency Activation

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-01 | The system shall provide a prominent SOS button on the home screen | High |
| FR-02 | The SOS button shall require a 3-second continuous hold to activate | High |
| FR-03 | The system shall display a circular progress indicator during the hold | Medium |
| FR-04 | Upon hold completion, the system shall display a 5-second countdown cancellation modal | High |
| FR-05 | The user may cancel the SOS trigger during the countdown period | High |
| FR-06 | Upon dispatch, the system shall redirect to the live dashboard after 1 second | Medium |
| FR-07 | An active SOS state shall be visually indicated with pulsing animations | Low |

### 2.2 Hands-Free Safety Triggers

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-08 | The system shall provide a toggle for physical shake detection | Medium |
| FR-09 | The system shall provide a toggle for voice keyword activation ("HELP HELP") | Medium |
| FR-10 | The system shall provide a toggle for AI-powered fall/crash detection | Medium |
| FR-11 | Each toggle shall have independent enable/disable state | Medium |
| FR-12 | Each toggle shall display a visual state indicator (color-coded) | Low |

### 2.3 Incident Dashboard

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-13 | The system shall display a proximity map showing victim location | High |
| FR-14 | The system shall display responding officer information (name, role, distance, ETA) | High |
| FR-15 | The system shall display live front and rear camera feeds | Medium |
| FR-16 | The system shall display a live ambient audio waveform monitor | Medium |
| FR-17 | The system shall provide a victim safety controls panel | Medium |
| FR-18 | The user may reject the assigned responder unit | Medium |
| FR-19 | The user may activate a panic lock that freezes all data sharing | High |
| FR-20 | The user may resolve/cancel an active SOS alert | Medium |
| FR-21 | The system shall display an incident timeline with cryptographic event log entries | Low |

### 2.4 Responder Portal

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-22 | Responders shall register via a credential submission form | High |
| FR-23 | The system shall support a three-state verification workflow (Civilian → Pending → Verified) | High |
| FR-24 | Verified responders shall see a nearby dispatch list of active incidents | High |
| FR-25 | Responders may accept or pass on individual incident dispatches | High |
| FR-26 | The system shall display responder trust tier (T1, T2, or T3) | Medium |
| FR-27 | The system shall restrict data access based on trust tier | High |

### 2.5 Trust Tier Access Model

| ID | Tier | Description | Access |
|----|------|-------------|--------|
| FR-28 | T1 | Government Dispatch (Police, EMT, Fire, FRSC, NSCDC) | Full GPS trail, front/rear cameras, live audio, medical details, emergency contacts, evidence downloads |
| FR-29 | T2 | Private Security (Licensed firms, gated guards) | Current GPS pin only, rear camera, live audio, victim photo. No front camera, medical profile, or evidence downloads |
| FR-30 | T3 | NGO/Community (Red Cross, volunteers) | General proximity pin and distance only. No cameras, audio, medical profiles, or contacts |

### 2.6 Medical Profile

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-31 | The system shall display full legal name, age, and blood type | High |
| FR-32 | The system shall display known medical conditions and current medications | High |
| FR-33 | The system shall display primary home address and local landmark description | Medium |
| FR-34 | The system shall display a list of emergency contacts with phone numbers | High |
| FR-35 | The user may edit their medical profile information | High |
| FR-36 | The user may add new emergency contacts (max 10) | Medium |
| FR-37 | The user may remove existing emergency contacts | Medium |

### 2.7 Incident Timeline

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-38 | The system shall log SOS trigger events with timestamps | Low |
| FR-39 | The system shall log encryption events (AES-256, SHA-256 hash) | Low |
| FR-40 | The system shall log SMS dispatch events to emergency services | Low |
| FR-41 | The system shall log family contact notification events | Low |
| FR-42 | The system shall log responder acceptance events | Low |
| FR-43 | The timeline shall display entry status (done/pending/error) | Low |

## 3. Non-Functional Requirements

| ID | Requirement | Description |
|----|-------------|-------------|
| NFR-01 | Cross-Platform | The application must run on iOS, Android, and Web |
| NFR-02 | Dark Mode | The application must support automatic light/dark theme switching based on system preference |
| NFR-03 | Responsive | The application should function on various screen sizes |
| NFR-04 | Performance | SOS activation should respond within 100ms of hold completion |
| NFR-05 | Accessibility | UI elements should use appropriate contrast and font sizes |
| NFR-06 | Privacy | Victim data access must be strictly controlled by trust tier |
| NFR-07 | Encryption | Evidence streams should reference AES-256 encryption |

## 4. Assumptions

- The application requires a device with internet connectivity for full functionality
- Users have access to a smartphone camera and microphone
- Responders have valid government-issued credentials for verification
- GPS/location services are available on the device
- The application does not currently connect to any backend service

## 5. Constraints

- Built exclusively with Expo SDK 57 and React Native 0.86.0
- No backend infrastructure currently exists
- No database or persistence layer is implemented
- All data in the current version is mocked/hardcoded
- No authentication or user session management is implemented
- No push notification infrastructure is configured
- No real-time WebSocket or socket infrastructure is configured

## 6. User Roles

### 6.1 Civilian / Victim
- Can trigger SOS alerts
- Can manage safety trigger toggles
- Can view incident dashboard during active SOS
- Can edit medical profile and emergency contacts
- Can activate panic lock

### 6.2 Pending Responder
- Has submitted credentials but not yet verified
- Cannot access dispatch feed
- Cannot see victim data

### 6.3 Verified Responder
- Can view nearby incident dispatches
- Can accept/reject dispatches
- Data access determined by trust tier (T1/T2/T3)
- Can view victim medical information (tier-dependent)
- Can access camera streams (tier-dependent)

## 7. System Features

1. **Emergency SOS** — One-touch emergency activation with safeguards against accidental triggers
2. **Hands-Free Detection** — Shake, voice, and fall detection for situations where manual SOS activation is impossible
3. **Live Monitoring** — Real-time GPS tracking, video feeds, and audio monitoring during incidents
4. **Tiered Responder Access** — Granular data access controls based on responder verification level
5. **Medical Profile** — Pre-registered medical information for rapid responder access
6. **Emergency Contacts** — Automatic notification of designated contacts during SOS events
7. **Incident Timeline** — Immutable cryptographic log of all incident events
8. **Panic Lock** — Emergency data freeze and silent secondary alert

## 8. Use Cases

### UC-01: Trigger SOS Alert
**Actors:** Civilian  
**Precondition:** User is on home screen  
**Flow:**
1. User presses and holds the SOS button for 3 seconds
2. Circular progress indicator fills during hold
3. 5-second countdown modal appears
4. User either cancels (tap cancel) or waits for countdown
5. System dispatches emergency alert
6. User is redirected to live dashboard
**Postcondition:** SOS is active, responders are notified

### UC-02: View Live Incident Dashboard
**Actors:** Civilian  
**Precondition:** SOS is active  
**Flow:**
1. System shows proximity map with victim and responder positions
2. Live front/rear camera feeds are displayed
3. Ambient audio waveform is shown
4. Incident timeline updates in real-time
5. User can access safety controls (reject responder, panic lock, resolve)

### UC-03: Register as Responder
**Actors:** Emergency personnel (Police, EMT, Security, etc.)  
**Precondition:** User is on Responder tab with Civilian status  
**Flow:**
1. User fills out credential form (name, DOB, phone, profession, badge ID, organization, region)
2. User uploads service ID card image (simulated)
3. User consents to background check
4. User submits form
5. Status changes to "Pending Verification"
6. Admin approves verification
7. Status changes to "Verified Responder"
**Postcondition:** User can view and accept dispatches

### UC-04: Accept Emergency Dispatch
**Actors:** Verified Responder  
**Precondition:** Responder status is "Verified", no active incident  
**Flow:**
1. Responder views list of nearby SOS incidents
2. Responder reviews incident details (category, threat level, distance, location)
3. Responder taps "Accept Dispatch"
4. Incident is removed from dispatch list
5. Responder enters active response mode with victim GPS and tier-appropriate data
**Postcondition:** Responder has accepted the dispatch

### UC-05: Manage Medical Profile
**Actors:** Civilian  
**Precondition:** User is on Profile tab  
**Flow:**
1. User views current medical information
2. User taps "Edit Info"
3. User modifies fields (name, age, blood type, conditions, medications, address, landmark)
4. User taps "Save safety credentials"
5. Updated information is displayed
**Postcondition:** Medical profile is updated

### UC-06: Activate Panic Lock
**Actors:** Civilian  
**Precondition:** SOS is active on dashboard  
**Flow:**
1. User taps "Panic Lock" button
2. All camera feeds, audio feeds, and medical profiles are frozen
3. Secondary distress signals are sent to registered contacts
4. Screen displays locked state
5. User can unlock sharing to resume normal operation
**Postcondition:** All data sharing is suspended
