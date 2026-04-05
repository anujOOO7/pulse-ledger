import { Card } from "../components/ui/Card";
import { SectionHeader } from "../components/ui/SectionHeader";

const contacts = [
  {
    icon: "✉️",
    label: "Email support",
    value: "support@pulseledger.app",
    href: "mailto:support@pulseledger.app",
    bg: "bg-coral/10"
  },
  {
    icon: "🐙",
    label: "GitHub",
    value: "github.com/pulse-ledger",
    href: "https://github.com",
    bg: "bg-gray-100 dark:bg-white/10"
  },
  {
    icon: "🐦",
    label: "Twitter / X",
    value: "@pulseledger",
    href: "https://twitter.com",
    bg: "bg-sky-50 dark:bg-sky-500/10"
  }
];

export const ContactPage = () => {
  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Contact"
        title="Get in touch"
        description="Have a question, found a bug, or want to give feedback? We'd love to hear from you."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        {contacts.map((c) => (
          <a
            key={c.label}
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
          >
            <Card className="h-full transition hover:border-coral/40">
              <div className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl text-xl ${c.bg}`}>
                {c.icon}
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-coral">
                {c.label}
              </p>
              <p className="mt-1 font-semibold text-ink-900 group-hover:text-coral dark:text-white dark:group-hover:text-coral transition-colors">
                {c.value}
              </p>
            </Card>
          </a>
        ))}
      </div>

      {/* Quick feedback form */}
      <Card>
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-100 text-lg dark:bg-white/10">
            💬
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-coral">Feedback</p>
            <h3 className="font-display text-lg font-semibold text-ink-900 dark:text-white">Send a message</h3>
          </div>
        </div>
        <div className="space-y-3">
          <textarea
            rows={4}
            placeholder="Tell us what's on your mind…"
            className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-coral focus:ring-2 focus:ring-coral/15 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-white/30"
          />
          <button className="rounded-xl bg-coral px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-coral/90 active:scale-[0.98]">
            Send feedback
          </button>
        </div>
      </Card>
    </div>
  );
};
