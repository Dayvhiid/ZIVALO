# Changelog

All notable changes to Zivalo will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [1.0.0] — 2026-07-04

### Added

#### Core SOS System
- Hold-to-activate SOS button with 3-second press and circular progress indicator
- 5-second countdown cancellation modal before dispatch
- Active SOS state with pulsing visual indicators

#### Hands-Free Safety Triggers
- Physical Shake Detection toggle
- Voice Keyword Activation ("HELP HELP") toggle
- AI Fall Detection toggle

#### Incident Dashboard
- Proximity map with simulated GPS visualization showing victim and responder positions
- Live front/rear camera feed display (mock implementation)
- Live ambient audio waveform monitor (mock implementation)
- Incident timeline with cryptographic event log entries
- Victim safety controls: reject responder, panic lock, resolve incident

#### Responder Portal
- Responder credential registration form (name, DOB, phone, profession, badge, organization, region)
- Three-state verification workflow: Civilian → Pending Verification → Verified Responder
- Proximity dispatch list with incident cards (category, threat level, distance, location)
- Active incident response view with tier-gated data access
- Trust Tier Selector (T1/T2/T3) for demo purposes

#### Medical Profile
- Medical information display (blood type, conditions, medications, address, landmarks)
- Edit mode for all medical profile fields
- Emergency contacts management (add/remove, max 10 contacts)
- Contact list with remove action per entry

#### User Interface
- Cross-platform support (iOS, Android, Web)
- Dark mode / Light mode theme support with system preference detection
- Native tab bar (iOS/Android) and custom web tab bar
- Animated splash screen with keyframe animations
- SF Symbols (Expo Symbols) for consistent cross-platform icons
- Tailwind CSS (NativeWind v5) styling

#### Architecture
- Expo SDK 57 (React Native 0.86.0)
- Expo Router file-based routing with typed routes
- Platform-specific implementations using `.web.tsx` convention
- Custom `useTheme` hook for theme-aware components
- Themed base components (`ThemedText`, `ThemedView`)
- Modular component architecture with domain-specific `zivalo/` directory
