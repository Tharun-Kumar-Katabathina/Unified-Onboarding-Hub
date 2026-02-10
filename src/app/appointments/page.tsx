import AppShell from "@/components/AppShell";
import Card from "@/components/Card";
import StatusPill from "@/components/StatusPill";
import { appointments, availableSlots } from "@/data/mock";

const statusTone = (status: string) => {
  if (status === "Confirmed") return "success";
  if (status === "Pending") return "warning";
  return "info";
};

export default function AppointmentsPage() {
  return (
    <AppShell
      title="Appointments"
      description="Schedule or manage onboarding appointments."
      actions={
        <button className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
          Request appointment
        </button>
      }
    >
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <Card title="Upcoming appointments">
          <div className="space-y-4">
            {appointments.map((appt) => (
              <div
                key={appt.id}
                className="flex flex-col gap-3 rounded-xl border border-slate-100 p-4 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {appt.title}
                  </p>
                  <p className="text-xs text-slate-500">
                    {appt.date} · {appt.time} · {appt.location}
                  </p>
                </div>
                <StatusPill label={appt.status} tone={statusTone(appt.status)} />
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-6">
          <Card title="Available slots" description="Pick a time that works">
            <div className="space-y-3">
              {availableSlots.map((slot) => (
                <div
                  key={slot.id}
                  className="flex items-center justify-between rounded-xl border border-slate-100 px-3 py-2 text-sm text-slate-700"
                >
                  <span>
                    {slot.date} · {slot.time}
                  </span>
                  <button className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-slate-300">
                    Book
                  </button>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Preparation checklist">
            <ul className="space-y-2 text-sm text-slate-600">
              <li>Bring your student ID and confirmation email.</li>
              <li>Prepare questions about courses and housing.</li>
              <li>Confirm attendance at least 24 hours prior.</li>
            </ul>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
