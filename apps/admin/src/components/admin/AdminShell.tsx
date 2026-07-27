"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ToastProvider } from "@/components/ui/Toast";
import { useRailCollapsed } from "@/lib/useRailCollapsed";

/**
 * N3 · Side-rail.
 *
 * Changes from the previous shell, all of them things a daily user feels:
 *
 * - **Grouped nav.** Ten flat links in one list gave no sense of what belongs
 *   together. Three groups — the site itself, the content, the account — cut the
 *   scanning cost.
 * - **Collapsible**, persisted to localStorage, so someone editing a wide table
 *   can reclaim 200px and keep it reclaimed.
 * - **Works on mobile.** The old rail was a fixed 16rem column with no drawer, so
 *   the panel was effectively unusable on a phone.
 * - **Active state is a rule, not a fill** — the same landmark language the
 *   public site uses.
 *
 * Session state stays owned by AuthGate; this component only renders it.
 */

type NavItem = {
  href: string;
  label: string;
  icon: IconName;
  superAdminOnly?: boolean;
};

type NavGroup = { label: string; items: NavItem[] };

const NAV: NavGroup[] = [
  {
    label: "Overview",
    items: [
      { href: "/", label: "Dashboard", icon: "gauge" },
      { href: "/settings", label: "Site & Homepage", icon: "settings" },
      { href: "/metrics", label: "Metrics", icon: "arrow-up" },
    ],
  },
  {
    label: "Content",
    items: [
      { href: "/people", label: "People", icon: "users" },
      { href: "/insights", label: "Insights", icon: "document" },
      { href: "/careers", label: "Careers", icon: "briefcase" },
      { href: "/testimonials", label: "Testimonials", icon: "quote" },
      { href: "/clients", label: "Clients", icon: "building" },
      { href: "/gallery", label: "Gallery", icon: "image" },
    ],
  },
  {
    label: "Account",
    items: [{ href: "/users", label: "Admin Users", icon: "user", superAdminOnly: true }],
  },
];

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export function AdminShell({
  session,
  onLogout,
  children,
}: {
  session: { name: string; email?: string; role: string };
  onLogout: () => void;
  children: React.ReactNode;
}) {
  const pathname = usePathname() || "/";
  const [collapsed, toggleCollapsed] = useRailCollapsed();
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Close the mobile drawer on navigation. Adjusted during render rather than in
  // an effect, so a stale-open drawer is never committed to the DOM.
  const [renderedPath, setRenderedPath] = useState(pathname);
  if (pathname !== renderedPath) {
    setRenderedPath(pathname);
    setDrawerOpen(false);
  }

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const groups = NAV.map((group) => ({
    ...group,
    items: group.items.filter(
      (item) => !item.superAdminOnly || session.role === "SUPER_ADMIN"
    ),
  })).filter((group) => group.items.length > 0);

  const rail = (
    <>
      <div
        className={`flex items-center gap-sm border-b border-on-ground-rule px-md py-md ${
          collapsed ? "lg:justify-center" : ""
        }`}
      >
        <Image
          src="/logo-on-dark.png"
          alt=""
          width={40}
          height={43}
          className="h-8 w-auto shrink-0"
        />
        {!collapsed ? (
          <div className="min-w-0">
            <p className="truncate font-display text-sm text-on-ground opsz-display-s">
              Indo Legal Services
            </p>
            <p className="font-outlier text-xs tracking-[0.12em] text-on-ground-2">ADMIN</p>
          </div>
        ) : null}
      </div>

      <nav aria-label="Admin sections" className="flex-1 overflow-y-auto px-xs py-md">
        {groups.map((group) => (
          <div key={group.label} className="mb-md last:mb-0">
            {collapsed ? (
              <div className="mx-sm mb-xs h-px bg-on-ground-rule" aria-hidden="true" />
            ) : (
              <p className="px-sm pb-2xs font-outlier text-xs uppercase tracking-[0.14em] text-on-ground-2/70">
                {group.label}
              </p>
            )}

            <ul>
              {group.items.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      title={collapsed ? item.label : undefined}
                      className={`relative flex min-h-9 items-center gap-sm rounded-card px-sm py-xs text-sm transition-colors duration-[120ms] ease-out focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-focus ${
                        collapsed ? "lg:justify-center" : ""
                      } ${
                        active
                          ? "bg-on-ground/[0.08] text-on-ground"
                          : "text-on-ground-2 hover:bg-on-ground/[0.05] hover:text-on-ground"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-full bg-accent-lift transition-opacity duration-[120ms] ${
                          active ? "opacity-100" : "opacity-0"
                        }`}
                      />
                      <Icon
                        name={item.icon}
                        size={16}
                        className={active ? "text-accent-lift" : ""}
                      />
                      {!collapsed ? <span className="truncate">{item.label}</span> : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-on-ground-rule p-xs">
        <a
          href={SITE_URL}
          target="_blank"
          rel="noreferrer noopener"
          title={collapsed ? "View live site" : undefined}
          className={`mb-2xs flex min-h-9 items-center gap-sm rounded-card px-sm py-xs text-sm text-on-ground-2 transition-colors duration-[120ms] ease-out hover:bg-on-ground/[0.05] hover:text-on-ground focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-focus ${
            collapsed ? "lg:justify-center" : ""
          }`}
        >
          <Icon name="external-link" size={16} />
          {!collapsed ? <span className="truncate">View live site</span> : null}
        </a>

        <div
          className={`flex items-center gap-sm rounded-card px-sm py-xs ${
            collapsed ? "lg:justify-center" : ""
          }`}
        >
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-on-ground/10 font-outlier text-xs text-on-ground">
            {initials(session.name)}
          </span>
          {!collapsed ? (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm text-on-ground">{session.name}</p>
              <p className="truncate font-outlier text-xs tracking-[0.08em] text-on-ground-2/80">
                {session.role.replace("_", " ")}
              </p>
            </div>
          ) : null}
          <button
            type="button"
            onClick={onLogout}
            aria-label="Log out"
            title="Log out"
            className={`grid h-8 w-8 shrink-0 place-items-center rounded-card text-on-ground-2 transition-colors duration-[120ms] ease-out hover:bg-on-ground/[0.07] hover:text-on-ground focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-focus ${
              collapsed ? "lg:hidden" : ""
            }`}
          >
            <Icon name="logout" size={16} />
          </button>
        </div>
      </div>
    </>
  );

  return (
    <ToastProvider>
      <div className="flex min-h-screen bg-paper-2">
        {/* ── Desktop rail ─────────────────────────────────────────── */}
        <aside
          className={`sticky top-0 hidden h-screen shrink-0 flex-col bg-ground transition-[width] duration-[220ms] ease-out lg:flex ${
            collapsed ? "w-[4.25rem]" : "w-64"
          }`}
        >
          {rail}
          <button
            type="button"
            onClick={toggleCollapsed}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="absolute -right-3 top-[4.5rem] grid h-6 w-6 place-items-center rounded-full border border-rule bg-paper-3 text-ink-3 shadow-whisper transition-colors duration-[120ms] ease-out hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            <Icon name={collapsed ? "chevron-right" : "chevron-left"} size={13} />
          </button>
        </aside>

        {/* ── Mobile drawer ────────────────────────────────────────── */}
        {drawerOpen ? (
          <div className="fixed inset-0 z-modal lg:hidden">
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setDrawerOpen(false)}
              className="absolute inset-0 bg-ground/50 backdrop-blur-[2px]"
            />
            <aside className="absolute inset-y-0 left-0 flex w-[17rem] max-w-[85vw] flex-col bg-ground">
              {rail}
            </aside>
          </div>
        ) : null}

        {/* ── Main ─────────────────────────────────────────────────── */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-sticky flex items-center gap-sm border-b border-rule bg-paper-2/95 px-md py-sm backdrop-blur-sm lg:hidden">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              className="grid h-10 w-10 place-items-center rounded-card text-ink transition-colors hover:bg-paper-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <Icon name="menu" size={20} />
            </button>
            <Image src="/logo.png" alt="" width={32} height={34} className="h-7 w-auto" />
            <span className="font-display text-sm text-ink opsz-display-s">ILS Admin</span>
          </header>

          <main className="min-w-0 flex-1 px-md py-lg sm:px-lg lg:px-2xl lg:py-2xl">
            <div className="mx-auto w-full max-w-[72rem]">{children}</div>
          </main>
        </div>
      </div>
    </ToastProvider>
  );
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "–";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
