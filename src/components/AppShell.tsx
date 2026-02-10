import Sidebar from "@/components/Sidebar";
import MobileNav from "@/components/MobileNav";

type AppShellProps = {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
};

export default function AppShell({
  title,
  description,
  actions,
  children,
}: AppShellProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex-1">
          <header className="border-b border-slate-200 bg-white px-6 py-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="text-2xl font-semibold">{title}</h1>
                {description ? (
                  <p className="mt-1 text-sm text-slate-600">{description}</p>
                ) : null}
              </div>
              {actions ? <div className="flex gap-3">{actions}</div> : null}
            </div>
            <div className="mt-4">
              <MobileNav />
            </div>
          </header>
          <main className="px-6 py-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
