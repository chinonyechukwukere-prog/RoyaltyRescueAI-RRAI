<p align="center">
  <img src="docs/assets/rrai-logo.png" alt="Royalty Rescue AI Logo" width="180" />
</p>

# Royalty Rescue AI (RRAI)

**AI-Assisted Emergency Medical Response Coordination for Nigeria**

> *2026 IBM AI Builders Challenge – North America · AI for Good category*
> *Developed entirely using IBM Bob as the primary planning, design, documentation, implementation, and testing tool.*

---

## 🔗 Live Application

| Environment | URL |
|---|---|
| **Production (IBM Cloud Code Engine)** | https://rrai-app.2hfsmhi5lmr6.us-east.codeengine.appdomain.cloud |
| **GitHub Repository** | https://github.com/chinonyechukwukere-prog/RoyaltyRescueAI-RRAI |
| **Competition Presentation (PPTX)** | [Download RRAI-Competition-Presentation.pptx](docs/RRAI-Competition-Presentation.pptx) |

> **⚠ Prototype notice:** All patients, hospitals, incidents, ambulance units, and organizations in this application are entirely fictional and are clearly labeled as such throughout the interface. This prototype does not connect to live emergency services, real hospitals, or Nigeria's 112 infrastructure.

---

## Table of Contents

1. [The Problem](#1-the-problem)
2. [Our Solution](#2-our-solution)
3. [User Roles](#3-user-roles)
4. [End-to-End Emergency Workflow](#4-end-to-end-emergency-workflow)
5. [IBM Technologies Used](#5-ibm-technologies-used)
6. [Technology Stack](#6-technology-stack)
7. [System Architecture](#7-system-architecture)
8. [Repository Structure](#8-repository-structure)
9. [Database Schema](#9-database-schema)
10. [API Reference](#10-api-reference)
11. [Security, Privacy, and AI Safety](#11-security-privacy-and-ai-safety)
12. [Local Setup](#12-local-setup)
13. [Test Results](#13-test-results)
14. [Prototype Limitations](#14-prototype-limitations)
15. [Social Impact and Future Roadmap](#15-social-impact-and-future-roadmap)

---

## 1. The Problem

A young, talented Nigerian was experiencing a life-threatening medical emergency. His family rushed him to the nearest hospital — only to be told that the doctors were on strike.

Desperate to save his life, they moved from one facility to another, losing precious minutes without knowing which hospital had available medical personnel, the necessary equipment, or the capacity to treat his condition.

He died before receiving the care he needed.

**The core failure was informational, not clinical.** The right care may have existed nearby. The gap was the absence of a coordination layer that could answer, in real time, which facility could actually receive him.

| Problem Dimension | Description |
|---|---|
| **Information gap** | No real-time visibility into hospital staffing, equipment, and capacity |
| **Coordination gap** | No shared workspace connecting callers, agents, hospitals, and ambulance services |
| **Handover gap** | Receiving hospitals have no advance notice of a patient's condition or needs |
| **Accountability gap** | No audit trail of decisions, making quality improvement impossible |
| **Access gap** | Emergency coordination is inaccessible without technical literacy or a smartphone |

---

## 2. Our Solution

Royalty Rescue AI (RRAI) is an AI-assisted emergency medical response coordination platform that connects citizens, trained human response agents, ambulance providers, and hospitals through a shared coordination workspace — supported by an IBM watsonx.ai Granite 4.0 AI copilot.

**What RRAI does:**

- Receives emergency requests from citizens via a public intake portal (no account required)
- Routes requests to trained response agents in a live dashboard
- Uses an AI copilot, powered by IBM watsonx.ai Granite 4.0, to retrieve verified hospital capability data and surface ranked, evidence-based recommendations
- Enforces server-side dual-pass validation — no hospital with unavailable, unverified, or outdated status can appear in a recommendation, regardless of AI output
- Requires explicit human approval at every consequential step (hospital selection, patient acceptance, ambulance dispatch)
- Generates a clinical handover summary so the receiving hospital knows the patient's condition before arrival
- Maintains a complete, immutable audit log of every action, AI suggestion, and human decision

**What RRAI never does:**

- Makes autonomous clinical or dispatch decisions
- Connect to live 112 services or government emergency infrastructure
- Use real patient data

---

## 3. User Roles

| Role | Description | Access |
|---|---|---|
| **Citizen** | Member of the public submitting an emergency request | Public intake portal only — no login required |
| **Response Agent** | Trained human coordinator managing active incidents | Incident dashboard, AI copilot, dispatch controls, handover generation |
| **Hospital Administrator** | Authorized hospital staff updating emergency availability | Hospital availability update, patient acceptance, handover acknowledgment |
| **Ambulance Dispatcher** | Coordinator assigning ambulance units to confirmed incidents | Dispatch panel within their organization |
| **Organization Administrator** | Views organization profile, users, and roles (read-only in MVP) | Organization-scoped admin panel |

---

## 4. End-to-End Emergency Workflow

The following describes the primary demo scenario (Scenario A — Independent Operator):

```
Step  Actor                 Action
────  ────────────────────  ───────────────────────────────────────────────────
 1    Citizen               Submits emergency request via public intake portal
                            (name, location, complaint, consent)
 2    System                Creates incident (status: new), routes to Org A
                            dashboard, issues reference number to citizen
 3    Response Agent        Opens incident on dashboard; reviews all submitted
                            details
 4    Response Agent        Queries AI copilot in natural language:
                            "Which hospitals near Ikeja have cardiac capacity?"
 5    AI Copilot            Pre-filters hospital registry (server-side) →
      + Backend             calls IBM watsonx.ai Granite 4.0 → post-filters
                            output → returns validated, ranked recommendations
 6    Response Agent        Reviews AI suggestions; selects a hospital; incident
                            status advances to hospital_selected
 7    Hospital Admin        Logs in; confirms patient acceptance for this
                            specific incident
 8    Response Agent        Reviews acceptance; selects an available ambulance
                            unit; confirms dispatch
 9    System                Advances status to dispatched; generates clinical
                            handover summary for receiving hospital
10    Hospital Admin        Views and acknowledges handover summary
11    Any stakeholder       Views complete audit log: every action, AI
                            suggestion, and human decision with timestamps
```

A second scenario (Scenario B) demonstrates multi-organization data isolation using a simulated inbound incident from a fictional 112-partner organization (Org B — Lagos 112 Coordination Centre) via a mock webhook endpoint.

---

## 5. IBM Technologies Used

### IBM Bob
IBM Bob served as the **primary tool for the entire project lifecycle** — from the first planning session through to production deployment.

| Lifecycle Phase | IBM Bob's Role |
|---|---|
| **Product planning** | Product Requirements Document (PRD v1.3), MVP Scope (v1.1) |
| **Technical design** | System Architecture Document (v1.7), API contracts, database schemas, state machines |
| **Implementation** | All 24 API routes, all dashboard pages, database migrations, security functions |
| **Testing** | Integration test suite (41 tests, 0 failures) |
| **Deployment** | IBM Cloud CLI commands, Dockerfile, Code Engine configuration |
| **Documentation** | This README, DEPLOYMENT.md, PROJECT-CONTEXT.md |

### IBM watsonx.ai — Granite 4.0

The AI Emergency Copilot is powered by **IBM Granite 4.0** (`ibm/granite-4-h-small`), called from the server-side API route after hospital eligibility pre-filtering.

| Parameter | Value |
|---|---|
| **Model** | `ibm/granite-4-h-small` (Granite 4.0, IBM multitenant — Dallas) |
| **Endpoint** | `https://us-south.ml.cloud.ibm.com/ml/v1/text/generation?version=2025-02-11` |
| **Auth** | IBM Cloud IAM API key → bearer token exchange per request |
| **Pattern** | Retrieval-Augmented Generation (RAG) |
| **Temperature** | 0.1 (factual retrieval — low randomness) |
| **Max tokens** | 1024 |
| **Fallback** | Structured stub response if API unavailable — dual-pass validation always runs |

**Dual-pass server-side validation** (the core AI safety mechanism):
1. **Pre-filter:** Before the AI call, all hospitals with `unavailable`, `pending_confirmation`, or `outdated` status are removed from the context. The model only receives eligible hospitals.
2. **Post-filter:** After the AI call, every hospital named in the AI output is re-validated against the live registry. Any hospital that fails any eligibility check is excluded before the response reaches the agent.
3. **Escalation:** If no eligible hospital exists, the system returns a human escalation prompt — it never invents alternatives.

### IBM Cloud Code Engine
The application is containerized and deployed to **IBM Cloud Code Engine** (us-east region).

| Resource | Value |
|---|---|
| **Registry** | IBM Container Registry — `us.icr.io/rrai-prototype/rrai-app:latest` |
| **Project** | `rrai-prototype` (us-east) |
| **Application** | `rrai-app` |
| **Scaling** | 0–3 instances, auto-scale |
| **Resources** | 0.25 vCPU · 1 GB memory per instance |
| **Image** | `node:22-alpine`, multi-stage build, Next.js standalone output (~271 MB) |

---

## 6. Technology Stack

| Layer | Technology | Version |
|---|---|---|
| **Frontend framework** | Next.js (App Router) | 14.2.35 |
| **UI components** | shadcn/ui + Radix UI | — |
| **Styling** | Tailwind CSS | ^3.4 |
| **Internationalization** | next-intl (English + Pidgin structure) | ^4.14 |
| **Form handling** | react-hook-form + Zod | ^7 / ^3 |
| **Icons** | lucide-react | ^0.511 |
| **Database** | PostgreSQL via Supabase | — |
| **Authentication** | Supabase Auth (JWT + custom claims hook) | — |
| **AI model** | IBM watsonx.ai Granite 4.0 | `ibm/granite-4-h-small` |
| **Hosting** | IBM Cloud Code Engine | us-east |
| **Container registry** | IBM Cloud Container Registry | us-south |
| **Language** | TypeScript | ^5 |
| **Runtime** | Node.js | 22 (Alpine) |

---

## 7. System Architecture

```mermaid
graph TD
    A["Citizen Portal<br/>(public, no login)"] -->|HTTPS POST| E
    B["Agent Dashboard<br/>(response_agent)"] -->|HTTPS| E
    C["Hospital Admin Portal<br/>(hospital_admin)"] -->|HTTPS| E
    D["Org Admin Panel<br/>(org_admin)"] -->|HTTPS| E

    subgraph "Next.js 14 — IBM Cloud Code Engine (us-east)"
        E["API Layer<br/>Auth Middleware · Org Scoping · Route Handlers"]
        F["Hospital Eligibility<br/>Validation Service<br/>(TypeScript module)"]
        E -->|pre-filter + post-filter| F
    end

    E -->|service-role key — server only| G
    E -->|IAM bearer token| H
    F -->|registry queries| G

    G[("Supabase PostgreSQL<br/>+ Auth + RLS")]
    H["IBM watsonx.ai<br/>Granite 4.0<br/>(us-south)"]
```

**Key architectural principles:**

| Principle | Implementation |
|---|---|
| **Human-in-the-loop** | Every consequential action requires an explicit human API call — no AI-triggered state transitions |
| **AI as retrieval, not decision** | The copilot suggests; the backend validates; the human approves |
| **Server-side enforcement** | RBAC, org scoping, and hospital eligibility enforced in API middleware — never in UI state alone |
| **Append-only audit** | `audit_log_entries` has no UPDATE or DELETE privilege granted to any application role |
| **Data isolation by design** | Every database query is scoped by `organization_id`; cross-org data is never exposed |
| **Fail safe** | If no eligible hospital exists, the system escalates to human — it never silently degrades |

---

## 8. Repository Structure

```
rrai/
│
├── app/                            Next.js App Router root
│   ├── page.tsx                    Root — redirects to /dashboard/login
│   ├── layout.tsx                  Root HTML shell, font loading
│   ├── globals.css                 Global Tailwind base styles
│   ├── report/                     Citizen submission confirmation page (F1)
│   │
│   ├── dashboard/                  Authenticated dashboard shell
│   │   ├── login/page.tsx          Login page (all roles)
│   │   ├── page.tsx                Agent incident list dashboard (F2)
│   │   ├── layout.tsx              Dashboard layout + auth guard
│   │   ├── admin/page.tsx          Org admin panel (F10)
│   │   └── incidents/[id]/
│   │       ├── page.tsx            Incident detail + AI copilot panel (F2, F3)
│   │       ├── acceptance/         Hospital patient acceptance view (F6)
│   │       ├── dispatch/           Ambulance dispatch controls (F7)
│   │       ├── handover/           Clinical handover summary (F8)
│   │       └── audit/              Incident audit log viewer (F9)
│   │
│   └── api/                        Next.js API routes (server-side only)
│       ├── auth/[action]/route.ts  Login / logout / refresh
│       ├── incidents/
│       │   ├── route.ts            POST (citizen intake), GET (agent list)
│       │   └── [id]/
│       │       ├── route.ts        GET detail, PATCH status/hospital
│       │       ├── acceptance/     POST patient acceptance (F6)
│       │       ├── dispatch/       GET units, POST dispatch assignment (F7)
│       │       ├── handover/       POST generate handover summary (F8)
│       │       └── audit/          GET incident audit log (F9)
│       ├── copilot/query/route.ts  POST — AI copilot with dual-pass validation (F3)
│       ├── hospitals/
│       │   ├── route.ts            GET hospital registry search (F4)
│       │   └── [id]/route.ts       GET/PUT hospital capability profile (F5)
│       ├── webhooks/112/route.ts   POST mock 112 inbound webhook (F11)
│       └── admin/
│           ├── org/route.ts        GET org profile + user list (F10)
│           └── refresh-hospital-timestamps/route.ts  POST — admin maintenance
│
├── components/                     Reusable React components (shadcn/ui base)
├── lib/
│   └── supabase/
│       └── server.ts               Lazy-initialized Supabase server client
│                                   (Proxy pattern — avoids build-time secret errors)
│
├── supabase/migrations/            PostgreSQL schema migrations (applied to Supabase)
│   ├── 001_enums.sql               All ENUM type definitions
│   ├── 002_tables.sql              All table definitions with FKs and constraints
│   ├── 003_rls.sql                 Row-Level Security policies (secondary isolation layer)
│   ├── 004_security_functions.sql  write_with_audit() + invalidate_acceptance_record()
│   │                               SECURITY DEFINER functions; audit_log_immutability trigger
│   ├── 005_seed_synthetic_data.sql Fictional hospitals, orgs, users, ambulance units
│   └── 006_table_grants.sql        GRANT/REVOKE privilege assignments per role
│
├── scripts/
│   ├── test-integration.ts         End-to-end integration test suite (41 tests)
│   └── reset-auth-passwords.ts     Demo account password reset utility
│
├── docs/
│   ├── PRD.md                      Product Requirements Document v1.3
│   ├── ARCHITECTURE.md             System Architecture Document v1.7
│   ├── MVP_SCOPE.md                MVP Scope and Acceptance Criteria v1.1
│   └── DEPLOYMENT.md               IBM Cloud Code Engine deployment guide
│
├── i18n/                           next-intl configuration
├── messages/                       Translation files (en, pcm — Nigerian Pidgin)
├── middleware.ts                   Next.js middleware — auth guard, route protection
├── Dockerfile                      Multi-stage build (node:22-alpine, standalone output)
├── .dockerignore                   Excludes .env.local, node_modules, scripts
├── next.config.mjs                 Next.js config — output: 'standalone'
└── .env.local.example              Environment variable template (no credentials)
```

---

## 9. Database Schema

Six PostgreSQL migrations define the complete schema, applied to Supabase.

### Core Tables

| Table | Purpose |
|---|---|
| `organizations` | The two synthetic operator organizations (Org A, Org B) |
| `users` | Seeded staff accounts with role and org assignment |
| `incidents` | Emergency records — full lifecycle from citizen intake to closure |
| `hospitals` | Fictional hospital identities and locations |
| `hospital_capability_profiles` | Real-time availability, staffing, equipment, accepted emergency types |
| `ambulance_units` | Synthetic ambulance roster per organization |
| `patient_acceptance_records` | Hospital confirmation of patient reception (never deleted) |
| `dispatch_assignments` | Ambulance-to-incident assignment records |
| `handover_summaries` | Pre-arrival clinical summaries for receiving hospitals |
| `audit_log_entries` | Immutable timestamped log of every system action |

### Key Incident Statuses (State Machine)

```
new → in_progress → hospital_selected → hospital_confirmed
    → dispatched → en_route → arrived → closed
                             ↕ (alert_issued — if hospital becomes unavailable post-acceptance)
```

### Availability Status Lifecycle

```
confirmed → unavailable         (hospital admin marks unavailable)
confirmed → pending_confirmation (re-verification required)
confirmed → outdated            (auto — if not re-verified within 4 hours)
```

Only hospitals with status `confirmed` and a non-outdated verification timestamp are eligible for AI copilot recommendations.

### Audit Log Security

The `audit_log_entries` table has **no UPDATE or DELETE privilege** granted to any application role. All writes go through the `write_with_audit()` SECURITY DEFINER PostgreSQL function, which enforces identity from the verified JWT — not from caller-supplied parameters. An `audit_log_immutability` trigger fires on any UPDATE or DELETE attempt for all roles, including `service_role`.

---

## 10. API Reference

All routes return JSON. All routes except those marked **Public** require a valid Supabase JWT (`Authorization: Bearer <token>`).

| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/incidents` | Public | Submit emergency request (citizen intake) |
| GET | `/api/incidents` | Agent / Org Admin | List incidents (org-scoped) |
| GET | `/api/incidents/:id` | Agent / Org Admin | Incident detail |
| PATCH | `/api/incidents/:id` | Agent | Update status and/or selected hospital |
| POST | `/api/copilot/query` | Agent | AI copilot query (dual-pass validated) |
| GET | `/api/hospitals` | Agent | Search hospital registry |
| GET | `/api/hospitals/:id` | Agent / Hospital Admin | Hospital capability profile |
| PUT | `/api/hospitals/:id` | Hospital Admin | Update availability status |
| POST | `/api/incidents/:id/acceptance` | Hospital Admin | Submit patient acceptance |
| GET | `/api/incidents/:id/dispatch` | Agent / Dispatcher | List available ambulance units |
| POST | `/api/incidents/:id/dispatch` | Agent / Dispatcher | Assign ambulance to incident |
| POST | `/api/incidents/:id/handover` | Agent | Generate clinical handover summary |
| PATCH | `/api/incidents/:id/handover` | Hospital Admin | Acknowledge handover receipt |
| GET | `/api/incidents/:id/audit` | Agent / Org Admin | Incident audit log |
| GET | `/api/admin/org` | Org Admin | Organization profile + user list |
| POST | `/api/admin/refresh-hospital-timestamps` | Org Admin | Maintenance — refresh verification timestamps |
| POST | `/api/webhooks/112` | Webhook secret | Receive mock 112 inbound incident (F11) |
| POST | `/api/auth/login` | Public | Authenticate and receive JWT |

**Key safety behaviours:**
- `POST /api/incidents/:id/dispatch` returns `422 DISPATCH_BLOCKED` if no valid patient acceptance record exists
- `POST /api/incidents/:id/acceptance` returns `422 ACCEPTANCE_BLOCKED_INELIGIBLE` if the hospital is not `confirmed` and current — no override path exists
- `POST /api/copilot/query` returns `escalation_required: true` with no recommendations if no eligible hospital passes validation

---

## 11. Security, Privacy, and AI Safety

### Authentication and Authorization
- All non-public routes require a Supabase JWT
- Role-based access control is enforced server-side in API middleware for every request
- Organization scoping: every database query is filtered by the authenticated user's `organization_id` JWT claim — users can never access data from another organization
- Hospital administrators are scoped to their specific facility by a `hospital_id` JWT claim

### Secrets Management
- `SUPABASE_SERVICE_ROLE_KEY`, `WATSONX_API_KEY`, `WATSONX_PROJECT_ID`, and `WEBHOOK_112_SECRET` are injected at runtime via IBM Cloud Code Engine environment secrets
- These values are never in source code, committed files, `NEXT_PUBLIC_*` variables, API responses, or application logs
- The Supabase `anon` key (browser-safe, enforced by RLS) is baked into the Next.js client bundle at build time — this is intentional and correct

### AI Safety Mechanisms
| Mechanism | Implementation |
|---|---|
| **Dual-pass server-side validation** | Pre-filter + post-filter via Hospital Eligibility Validation Service — applies to every copilot query |
| **No ineligible recommendations** | Hospitals with `unavailable`, `pending_confirmation`, or `outdated` status excluded at server layer — cannot be bypassed by any prompt |
| **Human approval required** | Hospital selection, patient acceptance, and ambulance dispatch each require explicit human API calls |
| **Escalation over invention** | If no eligible hospital exists, the system returns an escalation prompt — it never fabricates alternatives |
| **AI content labeling** | AI-generated rationale is labeled "AI Suggested"; registry facts are labeled "Registry Data"; human decisions are labeled "Agent Confirmed" |
| **Audit logging of AI queries** | Every copilot query and response is logged in the incident audit trail with the `ai_suggestion` source label |

### Audit Immutability
- `audit_log_entries`: no UPDATE or DELETE granted to any role; all writes via `write_with_audit()` SECURITY DEFINER
- `audit_log_immutability` trigger: fires on any attempted UPDATE or DELETE — raises exception for all roles including `service_role`
- `patient_acceptance_records`: never deleted; `operationally_valid` flag can be set `false` by system safety control only — original acceptance data always preserved

### Privacy (Prototype)
- All citizen data collected is synthetic
- Consent is a required, blocking field on the citizen intake form
- No real personal data is permitted in the prototype database
- All fictional records are seeded with an `is_synthetic: true` flag and labeled in the UI

---

## 12. Local Setup

### Prerequisites

| Tool | Version |
|---|---|
| Node.js | 22+ |
| npm | 10+ |
| A Supabase project | Free tier sufficient |

### Environment Variables

Copy `.env.local.example` to `.env.local` and populate the values. **Never commit `.env.local`.**

```bash
cp .env.local.example .env.local
```

Required variables:

```
# Supabase (safe for browser — enforced by RLS)
NEXT_PUBLIC_SUPABASE_URL=https://<your-project>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-key>

# Server-side secrets (never expose to client)
SUPABASE_SERVICE_ROLE_KEY=<service-role-key>

# IBM watsonx.ai (server-side only)
WATSONX_API_KEY=<ibm-cloud-iam-api-key>
WATSONX_PROJECT_ID=<watsonx-project-id>
WATSONX_URL=https://us-south.ml.cloud.ibm.com

# Application config
WEBHOOK_112_SECRET=<any-string-secret-for-local-dev>
OUTDATED_THRESHOLD_HOURS=4
DEFAULT_CITIZEN_ORG_ID=aaaaaaaa-0001-0001-0001-000000000001
WEBHOOK_ORG_B_ID=bbbbbbbb-0002-0002-0002-000000000002
```

### Database Setup

Apply all six migrations to your Supabase project in order:

```bash
# Using Supabase CLI (requires supabase link first)
supabase db push

# Or apply manually in Supabase SQL Editor in order:
# 001_enums.sql → 002_tables.sql → 003_rls.sql
# 004_security_functions.sql → 005_seed_synthetic_data.sql → 006_table_grants.sql
```

Enable the `custom_access_token` Auth Hook in your Supabase project (required for custom JWT role claims):
- Supabase Dashboard → Authentication → Hooks → Custom Access Token Hook
- Target function: `public.custom_access_token_hook`

### Install and Run

```bash
npm install
npm run dev
# Application available at http://localhost:3000
```

### Demo Accounts

All accounts use the same seeded password (set via `RRAI_SEED_PASSWORD` during migration or `scripts/reset-auth-passwords.ts`).

| Role | Email |
|---|---|
| Response Agent (Org A) | `emeka.agent@rapidresponse-ng.synthetic` |
| Hospital Administrator | `ngozi.admin@sunrise-synthetic.ng` |
| Organization Administrator (Org A) | `adaeze.orgadmin@rapidresponse-ng.synthetic` |
| Response Agent (Org B) | *(available — see seed data)* |

### Run Integration Tests

```powershell
# Terminal 1 — start the dev server
npm run dev

# Terminal 2 — run integration tests
$env:RRAI_SEED_PASSWORD = "YourSeedPassword"
npx tsx scripts/test-integration.ts
```

---

## 13. Test Results

Integration tests were run against the full MVP workflow including AI copilot, patient acceptance, dispatch, handover, and audit log.

```
╔══════════════════════════════════════════════════════════════╗
║   RRAI Integration Test — MVP Workflow                       ║
╚══════════════════════════════════════════════════════════════╝

  RESULTS:  41  passed   0   failed   0   skipped
```

| Test Area | Acceptance Criteria Covered |
|---|---|
| Citizen intake (consent gate + 201 response + reference number format) | AC-01, AC-02 |
| Agent authentication + JWT role claims | AC-03 |
| 401 on unauthenticated requests | AC-04 |
| Incident queue (org-scoped visibility) | AC-05 |
| Incident detail | AC-06 |
| AI copilot dual-pass validation (eligible/excluded/escalation) | AC-07 |
| Hospital registry | AC-08 |
| Patient acceptance (hospital_selected → acceptance → blocking dispatch gate) | AC-09 |
| Ambulance dispatch | AC-10 |
| Clinical handover summary | AC-11 |
| Audit log completeness | AC-12 |
| Org admin login and admin API access | AC-13 |
| Role isolation (agent denied on admin routes) | AC-14 |
| Hospital admin login and profile update | AC-15 |

**Live deployment smoke tests (IBM Cloud Code Engine):**

| Test | Result |
|---|---|
| `POST /api/incidents` (citizen intake, public route) | ✅ 201 — incident created |
| `GET /api/incidents` (no auth) | ✅ 401 |
| `POST /api/copilot/query` (no auth) | ✅ 401 |
| `GET /dashboard/login` | ✅ 200 |
| `GET /dashboard` | ✅ 200 |
| `GET /report` | ✅ 200 |
| `GET /` | ✅ 307 → `/dashboard/login` (middleware redirect) |

---

## 14. Prototype Limitations

The following are intentional constraints of the competition prototype, not defects.

| Limitation | Detail |
|---|---|
| **Synthetic data only** | All hospitals, patients, incidents, organizations, and ambulance units are fictional. Labeled throughout the UI. |
| **No live 112 integration** | The mock webhook (`POST /api/webhooks/112`) simulates an inbound 112-partner incident. No telephony or government service connection exists. |
| **Simulated ambulance dispatch** | Ambulance units are a seeded roster; no real GPS tracking, routing, or mapping. |
| **No real-time notifications** | Dashboard updates use Supabase real-time subscriptions. No SMS, push, or email notifications. |
| **Seeded user accounts** | No self-service user registration or role management UI in the MVP — accounts are seeded at the database level. |
| **English + limited Pidgin only** | The i18n structure supports future language additions; Hausa, Yoruba, Igbo are deferred to Phase 2. |
| **No live map visualization** | No live ambulance routing or map display — deferred to Phase 2. |
| **Hospital data is static** | The ~12 fictional hospitals are seeded; no live feed from real hospital systems. |
| **No MFA or SSO** | Standard email/password authentication only. MFA and government ID verification are Phase 2. |

---

## 15. Social Impact and Future Roadmap

### Why This Matters

Nigeria has over 220 million people. Emergency response coordination is fragmented — information about which hospital has capacity, which has staff available, and which ambulance can reach a patient is not centralized or consistently accessible. RRAI proposes a coordination layer that does not require building new hospitals or hiring new staff: it makes the capacity that already exists findable and reachable in a verified, accountable, human-led way.

### Expected Impact (if scaled)

- Reduction in time lost to uncoordinated hospital searches during emergencies
- Hospitals receiving verified pre-arrival clinical summaries — enabling preparation before patient arrival
- Immutable accountability trail for every emergency — supporting quality improvement and incident review
- Multi-organization architecture supporting both private emergency services (Model A) and future authorized integration with national 112 infrastructure (Model B)

### Future Roadmap

| Capability | Phase |
|---|---|
| Voice / IVR citizen intake | Phase 2 |
| Native mobile app (iOS / Android) | Phase 2 |
| SMS / push notifications for agents and hospitals | Phase 2 |
| Hausa, Yoruba, Igbo, Fulfulde language support | Phase 2 |
| Self-service organization registration and verification | Phase 2 |
| Live ambulance routing with map visualization | Phase 2 |
| Operational dashboards and incident analytics | Phase 2 |
| MFA and SSO for staff accounts | Phase 2 |
| Authorized live integration with Nigerian 112 infrastructure | Phase 3 (requires government authorization) |
| Real-time hospital self-reporting data feeds | Phase 3 |
| Predictive hospital capacity modeling | Phase 3 |
| Fine-tuned emergency domain AI model | Phase 3 |

---

## Documentation

| Document | Description |
|---|---|
| [`docs/PRD.md`](docs/PRD.md) | Product Requirements Document v1.3 |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | System Architecture Document v1.7 |
| [`docs/MVP_SCOPE.md`](docs/MVP_SCOPE.md) | MVP Scope, Feature Classification, and Acceptance Criteria v1.1 |
| [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) | IBM Cloud Code Engine Deployment Guide |

---

## About This Project

**Competition:** 2026 IBM AI Builders Challenge – North America · AI for Good category
**Founder & Product Lead:** Chinonye V. Chukwukere
**Primary Development Tool:** IBM Bob (planning · design · documentation · implementation · testing · deployment)
**IBM AI:** watsonx.ai Granite 4.0 (`ibm/granite-4-h-small`)
**IBM Cloud:** Code Engine (us-east) · Container Registry (us-south)

---

*This prototype uses entirely synthetic data. No real patients, hospitals, or emergency incidents are represented. The system does not connect to live emergency services. All fictional organizations and individuals are clearly labeled as such throughout the application.*
