import { BudgetSettings } from "../components/features/BudgetSettings";
import { Card } from "../components/ui/Card";
import { SectionHeader } from "../components/ui/SectionHeader";
import { ThemeToggle } from "../components/ui/ThemeToggle";
import { useAuthStore } from "../store/authStore";

export const SettingsPage = () => {
  const user = useAuthStore((s) => s.user);

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Settings"
        title="Manage your preferences"
        description="Control your account, appearance, and spending limits all in one place."
      />

      {/* Profile card */}
      <Card>
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-100 text-lg dark:bg-white/10">
            👤
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-coral">Account</p>
            <h3 className="font-display text-lg font-semibold text-ink-900 dark:text-white">Your profile</h3>
          </div>
        </div>
        <div className="rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 dark:border-white/10 dark:bg-white/5">
          <p className="text-xs text-gray-400 dark:text-white/40">Signed in as</p>
          <p className="mt-0.5 font-semibold text-ink-900 dark:text-white">{user?.email ?? "—"}</p>
        </div>
      </Card>

      {/* Appearance */}
      <Card>
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-100 text-lg dark:bg-white/10">
            🎨
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-coral">Appearance</p>
            <h3 className="font-display text-lg font-semibold text-ink-900 dark:text-white">Theme</h3>
          </div>
        </div>
        <div className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 dark:border-white/10 dark:bg-white/5">
          <div>
            <p className="font-semibold text-sm text-ink-900 dark:text-white">Dark / Light mode</p>
            <p className="text-xs text-gray-400 dark:text-white/40 mt-0.5">
              Toggle between light and dark theme
            </p>
          </div>
          <ThemeToggle />
        </div>
      </Card>

      {/* Budget limits */}
      <BudgetSettings />
    </div>
  );
};
