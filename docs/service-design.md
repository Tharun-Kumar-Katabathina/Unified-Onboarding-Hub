# Unified Onboarding Hub — Service Design Foundation

## Part 1 — Service Design Foundation

### 1. Define the Service Problem
**Current onboarding pain points**
- Students navigate 5-8 separate systems for admissions, documents, housing, fees, ID, and course registration.
- Status visibility is unclear; students do not know what is complete or blocked.
- Requests and approvals happen via email, creating delays and lost context.
- Deadlines and requirements differ by department, causing confusion and missed steps.

**Business and operational impact**
- High inbound support volume (calls, emails, walk-ins) for basic status questions.
- Rework and manual escalation for missing or incorrect documents.
- Delayed revenue recognition due to late payments and incomplete enrollments.
- Staff burnout and inconsistent service quality across departments.

### 2. Stakeholder Map
**Primary users**
- Incoming students (undergraduate, graduate, international, transfer)
- Parents/guardians (supporting documentation and payments)

**Frontstage staff**
- Admissions counselors
- Housing coordinators
- Student finance officers
- Academic advisors
- Orientation leaders

**Backstage teams**
- Registrar and academic systems administrators
- IT support and identity management
- Compliance and data privacy
- Facilities and campus services

**External actors**
- Payment processors
- Document verification services
- Government/visa agencies for international students
- Third-party housing vendors

### 3. Ecosystem Map
**Systems involved**
- Student portal (admissions status, program information)
- Payment gateway (tuition deposits, fees, holds)
- Housing system (contracts, room assignments)
- Academic registration (course catalog, prerequisites)
- ID system (photo capture, card provisioning)
- Email/notifications (official communications)

**System breakdowns**
- Siloed data creates duplicate entry and mismatched records.
- Inconsistent identity across systems causes access failures.
- No single source of truth for “onboarding complete.”
- Status updates lag and are not automatically propagated.

### 4. User Journey
**Awareness**
- Pain points: unclear next steps after application submission
- Emotional state: anxious, uncertain

**Acceptance**
- Pain points: no consolidated checklist, deadlines spread across emails
- Emotional state: excited but overwhelmed

**Pre-arrival**
- Pain points: document uploads fail, payment status not visible
- Emotional state: stressed, worried about delays

**Arrival**
- Pain points: ID and housing issues handled in separate offices
- Emotional state: time-pressured, frustrated

**First Week**
- Pain points: course registration blocks due to missing approvals
- Emotional state: frustrated but motivated

### 5. Service Blueprint (condensed)
**User actions**
- Accept offer, submit documents, pay deposit, schedule orientation, register courses

**Frontstage interactions**
- Portal checklist, advisor messages, appointment scheduling, status updates

**Backstage processes**
- Document validation, holds management, identity provisioning, housing allocation

**Support systems**
- CRM, SIS, payment gateway, ID management, notification service

**Pain points**
- Status uncertainty, duplicate requests, and manual approvals

### 6. Frontstage vs Backstage
**Frontstage (visible)**
- Smart checklist, document upload, appointment scheduling, payment status, notifications

**Backstage (invisible)**
- Data synchronization between SIS and CRM
- Compliance checks and identity verification
- Staff approvals and holds resolution

### 7. Business Constraints
- Legacy systems with limited APIs
- Fixed budgets and procurement cycles
- Department silos and varying policies
- Compliance (FERPA/GDPR, payment security)
- Staff workload and seasonal peaks

---

## Part 2 — Solution Design

### Service Concept: Unified Onboarding Hub
The Unified Onboarding Hub centralizes onboarding tasks into a single service layer that orchestrates the work across departments. It provides a clear, personalized checklist and real-time status so students know exactly what to do, and staff can resolve blockers quickly.

**Core features**
- Smart checklist with prioritized tasks and deadlines
- Status tracking for each requirement, including dependencies
- Appointment scheduling for advisors and housing
- Secure document upload with validation status
- Payment integration for deposits and fees
- Orientation and arrival guidance
- Alerts and reminders via email and in-app

**Experience and operational improvements**
- Students get one entry point and predictable progress.
- Staff see fewer “where am I?” inquiries due to live status.
- Back-office work becomes measurable and easier to coordinate.
- Faster onboarding completion and earlier revenue capture.
