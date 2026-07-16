"use client";

import Image from "next/image";
import Link from "next/link";

const navItems: Array<{ href: string; label: string; superAdminOnly?: boolean }> = [
  { href: "/", label: "Dashboard" },
  { href: "/settings", label: "Site & Homepage" },
  { href: "/metrics", label: "Metrics" },
  { href: "/people", label: "People" },
  { href: "/insights", label: "Insights" },
  { href: "/careers", label: "Careers" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/clients", label: "Clients" },
  { href: "/gallery", label: "Gallery" },
  { href: "/users", label: "Admin Users", superAdminOnly: true },
];

export function AdminShell({
  session,
  onLogout,
  children,
}: {
  session: { name: string; role: string };
  onLogout: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-paper">
      <aside className="flex w-64 flex-shrink-0 flex-col bg-navy-950 text-white">
        <div className="flex items-center gap-3 border-b border-white/10 px-6 py-6">
          <Image
            src="/logo-on-dark.png"
            alt="Indo Legal Services"
            width={40}
            height={43}
            className="h-9 w-auto"
          />
          <span className="font-serif text-sm">ILS Admin</span>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-6">
          {navItems
            .filter((item) => !item.superAdminOnly || session.role === "SUPER_ADMIN")
            .map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-sm px-3 py-2 text-sm font-medium text-white/75 transition-colors hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
        </nav>

        <div className="border-t border-white/10 px-6 py-5">
          <p className="text-sm font-medium text-white">{session.name}</p>
          <p className="text-xs uppercase tracking-wide text-white/50">
            {session.role.replace("_", " ")}
          </p>
          <button
            type="button"
            onClick={onLogout}
            className="mt-4 text-sm font-semibold text-brass-300 hover:text-brass-200"
          >
            Log out
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto px-8 py-10">
        <div className="mx-auto max-w-5xl">{children}</div>
      </main>
    </div>
  );
}
