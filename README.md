# Unified Onboarding Hub

An end-to-end service design portfolio project for a unified university onboarding experience. The project includes service design artifacts and a functional Next.js + Tailwind prototype.

## Project Contents
- **Service design foundation:** `docs/service-design.md`
- **Case study:** `docs/case-study.md`
- **Deployment guide:** `docs/deployment.md`
- **Prototype pages:** Dashboard, Documents, Appointments, Notifications, Profile

## Local Development
```bash
npm install
npm run dev
```

Open `http://localhost:3000` to view the prototype.

## Prototype Features
- Smart checklist with progress tracking
- Document upload experience with status indicators
- Appointment scheduling flow and available slots
- Notifications and reminders
- Student profile summary with advisor contact

## Folder Structure
```
src/
├─ app/
│  ├─ appointments/
│  ├─ documents/
│  ├─ notifications/
│  ├─ profile/
│  ├─ layout.tsx
│  ├─ page.tsx
│  └─ globals.css
├─ components/
├─ data/
└─ lib/
```

## Deployment
Follow the steps in `docs/deployment.md` for GitHub and Vercel setup.
