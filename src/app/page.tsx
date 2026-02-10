import AppShell from "@/components/AppShell";
import Card from "@/components/Card";
import ProgressBar from "@/components/ProgressBar";
import StatusPill from "@/components/StatusPill";
import {
  onboardingProgress,
  checklist,
  appointments,
  notifications,
} from "@/data/mock";

const statusTone = (status: string) => {
  if (["Complete", "Verified", "Confirmed"].includes(status)) return "success";
  if (["In Review", "Pending"].includes(status)) return "warning";
  if (status === "Missing") return "neutral";
  return "info";
};

export default function Home() {
  const nextAppointment = appointments[0];

  return (
    <AppShell
      title="Dashboard"
      description="Track onboarding progress and upcoming tasks."
      actions={
        <button className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:text-slate-900">
          Download guide
        </button>
      }
    >
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <Card
            title="Onboarding progress"
            description="You're 67% complete. Focus on the next 3 items."
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>
                  {onboardingProgress.completed} of{" "}
                  {onboardingProgress.total} tasks completed
                </span>
                <span className="font-semibold text-slate-900">
                  {onboardingProgress.percent}%
                </span>
              </div>
              <ProgressBar value={onboardingProgress.percent} />
              <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
                Next milestone: Enrollment deposit and housing preference form.
              </div>
            </div>
          </Card>

          <Card title="Checklist" description="Priority items due this month">
            <div className="divide-y divide-slate-100">
              {checklist.map((task) => (
                <div
                  key={task.id}
                  className="flex flex-col gap-3 py-3 md:flex-row md:items-center md:justify-between"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {task.title}
                    </p>
                    <p className="text-xs text-slate-500">Due {task.due}</p>
                  </div>
                  <StatusPill
                    label={task.status}
                    tone={statusTone(task.status)}
                  />
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card title="Next appointment">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-slate-900">
                {nextAppointment.title}
              </p>
              <p className="text-sm text-slate-600">
                {nextAppointment.date} · {nextAppointment.time}
              </p>
              <p className="text-xs text-slate-500">
                {nextAppointment.location}
              </p>
              <StatusPill
                label={nextAppointment.status}
                tone={statusTone(nextAppointment.status)}
              />
            </div>
          </Card>

          <Card title="Recent alerts" description="Latest notifications">
            <div className="space-y-3">
              {notifications.slice(0, 3).map((note) => (
                <div
                  key={note.id}
                  className="rounded-xl border border-slate-100 p-3"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-900">
                      {note.title}
                    </p>
                    <span className="text-xs text-slate-500">{note.date}</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">{note.message}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
