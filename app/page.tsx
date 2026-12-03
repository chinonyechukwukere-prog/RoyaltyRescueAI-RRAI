import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Royalty Rescue AI — Emergency Response Copilot",
  description:
    "AI-assisted emergency medical response coordination for Nigeria. 2026 IBM AI Builders Challenge prototype.",
};

const CARDS = [
  {
    id: "citizen",
    icon: "🚨",
    title: "Citizen Portal",
    subtitle: "Emergency Reporting",
    description:
      "Report a medical emergency without an account or login. Any member of the public can submit a request and receive a reference number.",
    href: "/report",
    external: false,
    accent: "emerald",
    cta: "Open Citizen Portal →",
  },
  {
    id: "agent",
    icon: "🧑‍💼",
    title: "Agent Portal",
    subtitle: "Incident Management · AI Copilot",
    description:
      "Response agents manage active incidents and query the IBM watsonx.ai Granite 4.0 copilot for verified hospital recommendations.",
    href: "/dashboard/login",
    external: false,
    accent: "navy",
    cta: "Sign in as Agent →",
  },
  {
    id: "hospital",
    icon: "🏥",
    title: "Hospital Administrator",
    subtitle: "Patient Acceptance · Handover",
    description:
      "Hospital staff confirm patient acceptance, acknowledge clinical handover summaries, and update facility availability.",
    href: "/dashboard/login",
    external: false,
    accent: "navy",
    cta: "Sign in as Hospital Admin →",
  },
  {
    id: "demo",
    icon: "▶",
    title: "Watch Demo Video",
    subtitle: "Competition Submission",
    description:
      "Watch the full end-to-end prototype demonstration submitted for the 2026 IBM AI Builders Challenge, AI for Good category.",
    href: "https://youtu.be/e-QEgoelSyQ",
    external: true,
    accent: "gold",
    cta: "Watch on YouTube →",
  },
  {
    id: "guide",
    icon: "📋",
    title: "Judge's Guide",
    subtitle: "Prototype Walkthrough",
    description:
      "Step-by-step walkthrough of the prototype workflow, role descriptions, and direct links to each part of the application.",
    href: "/guide",
    external: false,
    accent: "emerald",
    cta: "Open Judge's Guide →",
  },
];

const ACCENT: Record<string, { border: string; badge: string; cta: string }> = {
  emerald: {
    border: "border-emerald-200 hover:border-emerald-400",
    badge: "bg-emerald-50 text-emerald-700",
    cta: "text-emerald-700 hover:text-emerald-900",
  },
  navy: {
    border: "border-blue-200 hover:border-blue-400",
    badge: "bg-blue-50 text-blue-800",
    cta: "text-blue-700 hover:text-blue-900",
  },
  gold: {
    border: "border-amber-200 hover:border-amber-400",
    badge: "bg-amber-50 text-amber-700",
    cta: "text-amber-700 hover:text-amber-900",
  },
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Prototype notice */}
      <div className="bg-amber-50 border-b border-amber-200">
        <p className="text-center text-xs text-amber-700 py-2 px-4">
          <strong>Prototype demonstration system.</strong> All patients, hospitals, incidents and organisations are entirely fictional. This is not a real emergency service. Do not use in a real emergency — call 112.
        </p>
      </div>

      {/* Hero */}
      <section className="bg-[#0D1B2A] text-white px-4 pt-14 pb-16">
        <div className="mx-auto max-w-3xl text-center">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <Image
              src="/rrai-logo.png"
              alt="Royalty Rescue AI logo"
              width={96}
              height={96}
              priority
              className="rounded-xl"
            />
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
            Royalty Rescue AI
          </h1>
          <p className="mt-2 text-lg text-blue-200 font-medium">
            Emergency Response Copilot
          </p>

          {/* Gold divider */}
          <div className="mx-auto mt-5 mb-5 w-16 h-1 rounded-full bg-[#C9A84C]" />

          {/* Tagline */}
          <p className="text-xl sm:text-2xl text-white/90 italic font-light leading-snug max-w-xl mx-auto">
            &ldquo;In an emergency, finding help should not become another emergency.&rdquo;
          </p>

          {/* Competition badge */}
          <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm text-blue-100">
            <span className="font-semibold text-[#C9A84C]">IBM</span>
            <span>AI Builders Challenge 2026 · AI for Good · North America</span>
          </div>
        </div>
      </section>

      {/* Cards */}
      <section className="flex-1 bg-gray-50 px-4 py-12">
        <div className="mx-auto max-w-5xl">
          <p className="text-center text-sm text-gray-500 mb-8 uppercase tracking-widest font-medium">
            Explore the prototype
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {CARDS.map((card) => {
              const a = ACCENT[card.accent];
              const inner = (
                <div
                  className={`group flex flex-col h-full rounded-xl border-2 bg-white p-6 shadow-sm transition-all duration-200 hover:shadow-md ${a.border}`}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <span className="text-2xl leading-none mt-0.5">{card.icon}</span>
                    <div>
                      <h2 className="text-base font-bold text-gray-900">{card.title}</h2>
                      <span className={`inline-block mt-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${a.badge}`}>
                        {card.subtitle}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed flex-1">
                    {card.description}
                  </p>
                  {(card.id === "agent" || card.id === "hospital") && (
                    <p className="mt-2 text-xs text-gray-400 italic">
                      Agent and Hospital Administrator portals share the same login page — access is determined by your assigned role.
                    </p>
                  )}
                  <span className={`mt-4 text-sm font-semibold transition ${a.cta}`}>
                    {card.cta}
                  </span>
                </div>
              );

              return card.external ? (
                <a
                  key={card.id}
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex"
                >
                  {inner}
                </a>
              ) : (
                <Link key={card.id} href={card.href} className="flex">
                  {inner}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0D1B2A] text-white/60 text-xs px-4 py-6">
        <div className="mx-auto max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-center sm:text-left space-y-1">
            <p className="font-semibold text-white/80">Chinonye V. Chukwukere · Founder & Product Lead</p>
            <p>Built with <span className="text-[#C9A84C] font-medium">IBM Bob</span> · Powered by <span className="text-[#C9A84C] font-medium">IBM watsonx.ai Granite 4.0</span> · Hosted on <span className="text-[#C9A84C] font-medium">IBM Cloud Code Engine</span></p>
          </div>
          <div className="text-center sm:text-right space-y-1">
            <a
              href="https://github.com/chinonyechukwukere-prog/RoyaltyRescueAI-RRAI"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              GitHub Repository ↗
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
