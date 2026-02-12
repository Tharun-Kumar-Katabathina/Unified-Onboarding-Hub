import AppShell from "@/components/AppShell";
import Card from "@/components/Card";
import StatusPill from "@/components/StatusPill";
import { notifications } from "@/data/mock";

const toneMap: Record<string, "success" | "warning" | "info" | "neutral"> = {
  success: "success",
  warning: "warning",
  info: "info",
};

export default function NotificationsPage() {
  return (
    <AppShell
      title="Notifications"
      description="Alerts, reminders, and updates from onboarding teams."
      actions={
        <button className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300">
          Mark all read
        </button>
      }
    >
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <Card title="Latest updates">
          <div className="space-y-4">
            {notifications.map((note) => (
              <div
                key={note.id}
                className="rounded-xl border border-slate-100 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-900">
                    {note.title}
                  </p>
                  <StatusPill
                    label={note.tone}
                    tone={toneMap[note.tone] ?? "neutral"}
                  />
                </div>
                <p className="mt-2 text-sm text-slate-600">{note.message}</p>
                <p className="mt-2 text-xs text-slate-500">{note.date}</p>
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-6">
          <Card title="Notification settings">
            <div className="space-y-3 text-sm text-slate-600">
              <div className="flex items-center justify-between rounded-xl border border-slate-100 px-3 py-2">
                <span>Deadline reminders</span>
                <span className="text-xs font-semibold text-slate-900">
                  Enabled
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-slate-100 px-3 py-2">
                <span>Document updates</span>
                <span className="text-xs font-semibold text-slate-900">
                  Enabled
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-slate-100 px-3 py-2">
                <span>Appointment changes</span>
                <span className="text-xs font-semibold text-slate-900">
                  Email only
                </span>
              </div>
            </div>
          </Card>

          <Card title="Reminders">
            <ul className="space-y-2 text-sm text-slate-600">
              <li>Submit financial aid form by Feb 10.</li>
              <li>Pay enrollment deposit by Feb 20.</li>
              <li>Confirm housing preferences by Feb 24.</li>
            </ul>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
