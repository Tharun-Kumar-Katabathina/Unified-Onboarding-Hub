import AppShell from "@/components/AppShell";
import Card from "@/components/Card";
import StatusPill from "@/components/StatusPill";
import { studentProfile } from "@/data/mock";

export default function ProfilePage() {
  return (
    <AppShell
      title="Profile"
      description="Student details and onboarding preferences."
      actions={
        <button className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300">
          Edit profile
        </button>
      }
    >
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <Card title="Student profile">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-xs text-slate-500">Name</p>
              <p className="text-sm font-semibold text-slate-900">
                {studentProfile.name}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Student ID</p>
              <p className="text-sm font-semibold text-slate-900">
                {studentProfile.studentId}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Program</p>
              <p className="text-sm font-semibold text-slate-900">
                {studentProfile.program}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Term</p>
              <p className="text-sm font-semibold text-slate-900">
                {studentProfile.term}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Campus</p>
              <p className="text-sm font-semibold text-slate-900">
                {studentProfile.campus}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Status</p>
              <StatusPill label={studentProfile.status} tone="info" />
            </div>
          </div>
        </Card>

        <div className="space-y-6">
          <Card title="Contact">
            <div className="space-y-3 text-sm text-slate-600">
              <div className="rounded-xl border border-slate-100 p-3">
                <p className="text-xs text-slate-500">Email</p>
                <p className="font-semibold text-slate-900">
                  {studentProfile.email}
                </p>
              </div>
              <div className="rounded-xl border border-slate-100 p-3">
                <p className="text-xs text-slate-500">Phone</p>
                <p className="font-semibold text-slate-900">
                  {studentProfile.phone}
                </p>
              </div>
            </div>
          </Card>

          <Card title="Assigned advisor">
            <p className="text-sm font-semibold text-slate-900">
              {studentProfile.advisor}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Office hours: Mon/Wed 2-4 PM
            </p>
            <button className="mt-4 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800">
              Message advisor
            </button>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
