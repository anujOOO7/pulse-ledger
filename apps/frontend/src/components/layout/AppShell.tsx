import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { ThemeToggle } from "../ui/ThemeToggle";
import { cn } from "../../utils/classNames";
import { useAuthStore } from "../../store/authStore";

/* ─── nav items ─────────────────────────────────────────── */
const mainLinks = [
  {
    to: "/", end: true, label: "Home",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-[18px] w-[18px] shrink-0">
        <path fillRule="evenodd" d="M9.293 2.293a1 1 0 0 1 1.414 0l7 7A1 1 0 0 1 17 11h-1v6a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-6H3a1 1 0 0 1-.707-1.707l7-7Z" clipRule="evenodd" />
      </svg>
    )
  },
  {
    to: "/transactions", end: false, label: "Transactions",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-[18px] w-[18px] shrink-0">
        <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm.75-11.25a.75.75 0 0 0-1.5 0v.66a3.654 3.654 0 0 0-1.06.468c-.61.399-1.19 1.055-1.19 2.023 0 .968.58 1.624 1.19 2.022a4.64 4.64 0 0 0 1.06.468v1.862a2.75 2.75 0 0 1-.485-.18.75.75 0 0 0-.66 1.342 4.255 4.255 0 0 0 1.145.36V16a.75.75 0 0 0 1.5 0v-.63a3.654 3.654 0 0 0 1.06-.468c.61-.398 1.19-1.054 1.19-2.022 0-.968-.58-1.624-1.19-2.023a4.64 4.64 0 0 0-1.06-.468V9.118c.194.042.37.106.485.18a.75.75 0 0 0 .66-1.342 4.255 4.255 0 0 0-1.145-.36v-.646Z" clipRule="evenodd" />
      </svg>
    )
  },
  {
    to: "/analytics", end: false, label: "Analytics",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-[18px] w-[18px] shrink-0">
        <path d="M15.5 2A1.5 1.5 0 0 0 14 3.5v13a1.5 1.5 0 0 0 3 0v-13A1.5 1.5 0 0 0 15.5 2ZM9.5 7A1.5 1.5 0 0 0 8 8.5v8a1.5 1.5 0 0 0 3 0v-8A1.5 1.5 0 0 0 9.5 7ZM3.5 12A1.5 1.5 0 0 0 2 13.5v3a1.5 1.5 0 0 0 3 0v-3A1.5 1.5 0 0 0 3.5 12Z" />
      </svg>
    )
  },
];

const secondaryLinks = [
  {
    to: "/settings", label: "Settings",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-[18px] w-[18px] shrink-0">
        <path fillRule="evenodd" d="M7.84 1.804A1 1 0 0 1 8.82 1h2.36a1 1 0 0 1 .98.804l.295 1.473c.497.144.971.342 1.416.587l1.25-.834a1 1 0 0 1 1.262.125l1.668 1.667a1 1 0 0 1 .125 1.263l-.834 1.25c.245.445.443.919.587 1.416l1.473.294a1 1 0 0 1 .804.98v2.361a1 1 0 0 1-.804.98l-1.473.295a6.95 6.95 0 0 1-.587 1.416l.834 1.25a1 1 0 0 1-.125 1.262l-1.667 1.668a1 1 0 0 1-1.263.125l-1.25-.834a6.953 6.953 0 0 1-1.416.587l-.294 1.473a1 1 0 0 1-.98.804H8.82a1 1 0 0 1-.98-.804l-.295-1.473a6.957 6.957 0 0 1-1.416-.587l-1.25.834a1 1 0 0 1-1.262-.125l-1.668-1.667a1 1 0 0 1-.125-1.263l.834-1.25a6.957 6.957 0 0 1-.587-1.416l-1.473-.294A1 1 0 0 1 1 11.18V8.82a1 1 0 0 1 .804-.98l1.473-.295c.144-.497.342-.971.587-1.416l-.834-1.25a1 1 0 0 1 .125-1.262L4.823 2.15a1 1 0 0 1 1.263-.125l1.25.834a6.957 6.957 0 0 1 1.416-.587l.294-1.473ZM13 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" clipRule="evenodd" />
      </svg>
    )
  },
  {
    to: "/contact", label: "Contact",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-[18px] w-[18px] shrink-0">
        <path fillRule="evenodd" d="M2 3.5A1.5 1.5 0 0 1 3.5 2h1.148a1.5 1.5 0 0 1 1.465 1.175l.716 3.223a1.5 1.5 0 0 1-1.052 1.767l-.933.267c-.41.117-.643.555-.48.95a11.542 11.542 0 0 0 6.254 6.254c.395.163.833-.07.95-.48l.267-.933a1.5 1.5 0 0 1 1.767-1.052l3.223.716A1.5 1.5 0 0 1 18 16.352V17.5a1.5 1.5 0 0 1-1.5 1.5h-1C7.165 19 1 12.835 1 5.5v-1A1.5 1.5 0 0 1 2 3.5Z" clipRule="evenodd" />
      </svg>
    )
  },
];

/* ─── nav item ───────────────────────────────────────────── */
const NavItem = ({ to, icon, label, end = false }: { to: string; icon: React.ReactNode; label: string; end?: boolean }) => (
  <NavLink
    to={to}
    end={end}
    className={({ isActive }) =>
      cn(
        "group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-100",
        isActive
          ? "bg-coral/8 text-coral font-semibold"
          : "text-gray-500 hover:bg-gray-100 hover:text-gray-800 dark:text-white/50 dark:hover:bg-white/8 dark:hover:text-white"
      )
    }
  >
    {({ isActive }) => (
      <>
        <span className={isActive ? "text-coral" : ""}>{icon}</span>
        <span className="hidden lg:block">{label}</span>
        {/* mobile tooltip */}
        <span className="pointer-events-none absolute left-full ml-2 hidden whitespace-nowrap rounded-lg bg-ink-900 px-2.5 py-1 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 lg:hidden dark:bg-white dark:text-ink-900">
          {label}
        </span>
      </>
    )}
  </NavLink>
);

/* ─── shell ──────────────────────────────────────────────── */
export const AppShell = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    queryClient.clear();
    navigate("/login");
  };

  const year = new Date().getFullYear();

  return (
    <div className="flex min-h-screen">

      {/* ── Sidebar ────────────────────────────────────────── */}
      <aside className="fixed left-0 top-0 z-40 flex h-full w-14 flex-col border-r border-gray-100 bg-white dark:border-white/[0.07] dark:bg-[#0d0d10] lg:w-[200px]">

        {/* Logo */}
        <div className="flex h-[60px] shrink-0 items-center gap-2.5 border-b border-gray-100 px-3 dark:border-white/10 lg:px-4">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-coral text-sm text-white shadow-sm">
            ⚡
          </div>
          <span className="hidden font-display text-[15px] font-bold text-ink-900 dark:text-white lg:block">
            Pulse Ledger
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-2 py-3">
          <p className="mb-1 hidden px-3 text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-white/25 lg:block">
            Navigation
          </p>
          <div className="space-y-0.5">
            {mainLinks.map((l) => (
              <NavItem key={l.to} to={l.to} icon={l.icon} label={l.label} end={l.end} />
            ))}
          </div>

          <div className="my-3 border-t border-gray-100 dark:border-white/10" />

          <p className="mb-1 hidden px-3 text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-white/25 lg:block">
            General
          </p>
          <div className="space-y-0.5">
            {secondaryLinks.map((l) => (
              <NavItem key={l.to} to={l.to} icon={l.icon} label={l.label} />
            ))}
          </div>
        </nav>

        {/* Footer */}
        <div className="shrink-0 border-t border-gray-100 px-2 py-3 dark:border-white/10">

          {/* Profile */}
          {user && (
            <div className="mb-2 flex items-center gap-2.5 rounded-lg px-3 py-2">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-coral text-[11px] font-bold text-white">
                {user.email[0].toUpperCase()}
              </div>
              <div className="hidden min-w-0 lg:block">
                <p className="text-xs font-semibold text-ink-900 dark:text-white">My Account</p>
                <p className="truncate text-[11px] text-gray-400 dark:text-white/40">{user.email}</p>
              </div>
            </div>
          )}

          {/* Theme */}
          <div className="flex items-center gap-2.5 rounded-lg px-3 py-2">
            <ThemeToggle />
            <span className="hidden text-sm font-medium text-gray-500 dark:text-white/50 lg:block">Theme</span>
          </div>

          {/* Sign out */}
          <button
            onClick={handleLogout}
            className="group relative mt-0.5 flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500 dark:text-white/30 dark:hover:bg-red-500/10 dark:hover:text-red-400"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-[18px] w-[18px] shrink-0">
              <path fillRule="evenodd" d="M3 4.25A2.25 2.25 0 0 1 5.25 2h5.5A2.25 2.25 0 0 1 13 4.25v2a.75.75 0 0 1-1.5 0v-2a.75.75 0 0 0-.75-.75h-5.5a.75.75 0 0 0-.75.75v11.5c0 .414.336.75.75.75h5.5a.75.75 0 0 0 .75-.75v-2a.75.75 0 0 1 1.5 0v2A2.25 2.25 0 0 1 10.75 18h-5.5A2.25 2.25 0 0 1 3 15.75V4.25Z" clipRule="evenodd" />
              <path fillRule="evenodd" d="M6 10a.75.75 0 0 1 .75-.75h9.546l-1.048-.943a.75.75 0 1 1 1.004-1.114l2.5 2.25a.75.75 0 0 1 0 1.114l-2.5 2.25a.75.75 0 1 1-1.004-1.114l1.048-.943H6.75A.75.75 0 0 1 6 10Z" clipRule="evenodd" />
            </svg>
            <span className="hidden lg:block">Sign out</span>
            <span className="pointer-events-none absolute left-full ml-2 hidden whitespace-nowrap rounded-lg bg-red-500 px-2.5 py-1 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 lg:hidden">
              Sign out
            </span>
          </button>

          {/* Help + copyright */}
          <div className="mt-3 hidden border-t border-gray-100 pt-3 dark:border-white/10 lg:block">
            <NavLink
              to="/contact"
              className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-gray-400 transition-colors hover:text-gray-600 dark:text-white/30 dark:hover:text-white/60"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="h-3.5 w-3.5">
                <path fillRule="evenodd" d="M15 8A7 7 0 1 1 1 8a7 7 0 0 1 14 0ZM9 5a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM6.75 8a.75.75 0 0 0 0 1.5h.75v1.75a.75.75 0 0 0 1.5 0v-2.5A.75.75 0 0 0 8.25 8h-1.5Z" clipRule="evenodd" />
              </svg>
              Help
            </NavLink>
            <p className="px-3 pt-1 text-[11px] text-gray-300 dark:text-white/20">
              Pulse Ledger © {year}
            </p>
          </div>
        </div>
      </aside>

      {/* ── Content ────────────────────────────────────────── */}
      <div className="flex min-h-screen w-full flex-col pl-14 lg:pl-[200px]">
        <main className="flex-1 animate-rise p-5 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>

    </div>
  );
};
