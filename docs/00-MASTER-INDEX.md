# 📘 Midan — Software Architecture Blueprint

> **منصة ميدان** — Iraqi Economic & Professional Platform
> Complete Technical Documentation for Production-Ready Flutter Application

---

## 📋 Table of Contents

| # | Document | Description | Status |
|---|----------|-------------|--------|
| 01 | [Design System](./01-DESIGN-SYSTEM.md) | Complete design tokens: colors, typography, spacing, shadows, animations | ✅ |
| 02 | [UI Kit](./02-UI-KIT.md) | All reusable UI components catalog with usage examples | ✅ |
| 03 | [Component Library](./03-COMPONENT-LIBRARY.md) | Full component library with props, variants, and states | ✅ |
| 04 | [Screen Flow](./04-SCREEN-FLOW.md) | User journey flows for all major paths | ✅ |
| 05 | [Navigation Map](./05-NAVIGATION-MAP.md) | Complete navigation graph with 121 screens | ✅ |
| 06 | [API Mapping](./06-API-MAPPING.md) | API endpoints required per screen | ✅ |
| 07 | [Flutter Widget Tree](./07-FLUTTER-WIDGET-TREE.md) | Widget tree structure for each screen | ✅ |
| 08 | [State Management](./08-STATE-MANAGEMENT.md) | Riverpod providers & state plan | ✅ |
| 09 | [Folder Structure](./09-FOLDER-STRUCTURE.md) | Project folder hierarchy (Clean Architecture) | ✅ |
| 10 | [Database Schema](./10-DATABASE-SCHEMA.md) | Prisma schema + ERD + relationships | ✅ |
| 11 | [API Documentation](./11-API-DOCUMENTATION.md) | REST API docs with request/response examples | ✅ |

---

## 🎯 Project Overview

**Midan** (منصة ميدان) is a premium mobile platform that combines:

- **Facebook**-style social feed (economic news, posts, articles)
- **LinkedIn**-style professional networking (jobs, experts, companies)
- **Bloomberg**-style financial data (market prices, currency, oil, gold)
- **Material Design 3** + **Apple HIG** design principles

### Target Platforms
- 📱 Android (min SDK 24 / Android 7.0)
- 📱 iOS (min iOS 14)
- 🌐 Web (optional, via Flutter Web)

### Tech Stack
| Layer | Technology |
|-------|-----------|
| **Mobile App** | Flutter 3.24+ / Dart 3.5+ |
| **State Management** | Riverpod 2.5+ |
| **Routing** | go_router 14+ |
| **Backend** | Next.js 16 API Routes (existing) + FastAPI (Python, for ML/AI) |
| **Database** | PostgreSQL 16 (primary) + Redis (cache) |
| **ORM** | Prisma 6 |
| **Authentication** | NextAuth.js + JWT |
| **Real-time** | Socket.io (chat, notifications) |
| **File Storage** | AWS S3 / Cloudflare R2 |
| **Push Notifications** | Firebase Cloud Messaging (FCM) + APNs |

---

## 📊 Project Metrics

| Metric | Value |
|--------|-------|
| Total Screens | **121** |
| Reusable Components | **85+** |
| API Endpoints | **180+** |
| Database Tables | **42** |
| User Roles | 4 (User, Expert, Company, Admin) |
| Supported Languages | 2 (English, Arabic) |
| Themes | 2 (Light, Dark) |

---

## 🗂️ Document Index by Category

### 🎨 Design & UI
- [01-DESIGN-SYSTEM.md](./01-DESIGN-SYSTEM.md) — Colors, typography, spacing, shadows
- [02-UI-KIT.md](./02-UI-KIT.md) — Component catalog
- [03-COMPONENT-LIBRARY.md](./03-COMPONENT-LIBRARY.md) — Full library with code

### 🧭 Navigation & Flow
- [04-SCREEN-FLOW.md](./04-SCREEN-FLOW.md) — User journeys
- [05-NAVIGATION-MAP.md](./05-NAVIGATION-MAP.md) — Navigation graph

### 🔌 Backend & API
- [06-API-MAPPING.md](./06-API-MAPPING.md) — Screen-to-API mapping
- [10-DATABASE-SCHEMA.md](./10-DATABASE-SCHEMA.md) — Database schema
- [11-API-DOCUMENTATION.md](./11-API-DOCUMENTATION.md) — REST API reference

### 📱 Flutter Implementation
- [07-FLUTTER-WIDGET-TREE.md](./07-FLUTTER-WIDGET-TREE.md) — Widget trees
- [08-STATE-MANAGEMENT.md](./08-STATE-MANAGEMENT.md) — Riverpod plan
- [09-FOLDER-STRUCTURE.md](./09-FOLDER-STRUCTURE.md) — Clean Architecture

---

## 🚀 Getting Started

### For Designers
1. Read [01-DESIGN-SYSTEM.md](./01-DESIGN-SYSTEM.md) for design tokens
2. Browse [02-UI-KIT.md](./02-UI-KIT.md) for available components
3. Reference [03-COMPONENT-LIBRARY.md](./03-COMPONENT-LIBRARY.md) for usage

### For Frontend Developers (Flutter)
1. Start with [09-FOLDER-STRUCTURE.md](./09-FOLDER-STRUCTURE.md) for project setup
2. Review [08-STATE-MANAGEMENT.md](./08-STATE-MANAGEMENT.md) for state architecture
3. Build screens using [07-FLUTTER-WIDGET-TREE.md](./07-FLUTTER-WIDGET-TREE.md)
4. Use [05-NAVIGATION-MAP.md](./05-NAVIGATION-MAP.md) for routing

### For Backend Developers
1. Study [10-DATABASE-SCHEMA.md](./10-DATABASE-SCHEMA.md) for data model
2. Implement APIs per [11-API-DOCUMENTATION.md](./11-API-DOCUMENTATION.md)
3. Map APIs to screens using [06-API-MAPPING.md](./06-API-MAPPING.md)

### For Product Managers
1. Review [04-SCREEN-FLOW.md](./04-SCREEN-FLOW.md) for user journeys
2. Track features via [05-NAVIGATION-MAP.md](./05-NAVIGATION-MAP.md)

---

## 📐 Conventions

### Naming
- **Files**: `kebab-case.tsx` / `snake_case.dart`
- **Components**: `PascalCase` (e.g., `MidanAvatar`)
- **Functions**: `camelCase` (e.g., `navigateToHome`)
- **Constants**: `UPPER_SNAKE_CASE` (e.g., `MIDAN_COLORS`)
- **Database tables**: `snake_case` plural (e.g., `users`, `posts`)

### Code Style
- TypeScript strict mode
- Flutter: effective Dart guidelines
- 2-space indentation
- Max line length: 100 characters

### Git Conventions
```
<type>(<scope>): <subject>

feat(auth): add biometric login
fix(feed): resolve pagination bug
docs(api): update endpoint docs
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

---

## 📅 Project Phases

| Phase | Description | Status |
|-------|-------------|--------|
| 1 | Design System & UI Kit | ✅ Complete |
| 2 | All Screens (121) | ✅ Complete |
| 3 | Interactive Prototype | ✅ Complete |
| 4 | **Backend API & Database** | 📋 Documentation (this blueprint) |
| 5 | **Flutter Implementation** | 📋 Ready to start |
| 6 | Admin Panel | 📋 Planned |
| 7 | Testing & Security | 📋 Planned |
| 8 | App Store & Play Store Launch | 📋 Planned |

---

## 📞 Contact

- **Project**: Midan (منصة ميدان)
- **Location**: Baghdad, Iraq
- **Year**: 2026
- **License**: Proprietary

---

*This blueprint is a living document. Update it as the project evolves.*
