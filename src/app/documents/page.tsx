import AppShell from "@/components/AppShell";
import Card from "@/components/Card";
import StatusPill from "@/components/StatusPill";
import { documents } from "@/data/mock";

const statusTone = (status: string) => {
  if (status === "Verified") return "success";
  if (status === "In Review") return "info";
  if (status === "Missing") return "warning";
  return "neutral";
};

export default function DocumentsPage() {
  return (
    <AppShell
      title="Documents"
      description="Upload required documents and track verification status."
      actions={
        <button className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
          Upload files
        </button>
      }
    >
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <Card title="Required documents">
          <div className="space-y-4">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-col gap-3 rounded-xl border border-slate-100 p-4 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {doc.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    Last update: {doc.updated}
                  </p>
                </div>
                <StatusPill label={doc.status} tone={statusTone(doc.status)} />
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-6">
          <Card title="Upload center" description="Drag and drop or browse">
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-600">
              <p className="font-semibold text-slate-900">
                Drop files to upload
              </p>
              <p className="mt-2">PDF, JPG, PNG up to 10MB</p>
              <button className="mt-4 rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-400">
                Browse files
              </button>
            </div>
            <div className="mt-4 rounded-xl bg-slate-50 p-4 text-xs text-slate-600">
              Tip: Make sure your name and student ID appear on all documents.
            </div>
          </Card>

          <Card title="Verification timeline">
            <div className="space-y-3 text-sm text-slate-600">
              <div className="rounded-xl border border-slate-100 p-3">
                Review started · Feb 5
              </div>
              <div className="rounded-xl border border-slate-100 p-3">
                Missing financial aid form · Feb 7
              </div>
              <div className="rounded-xl border border-slate-100 p-3">
                ID verified · Feb 3
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
