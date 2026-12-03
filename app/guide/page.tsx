import Link from "next/link";

export const metadata = {
  title: "Judge's Guide — Royalty Rescue AI",
  description:
    "Step-by-step walkthrough of the Royalty Rescue AI prototype for IBM AI Builders Challenge 2026 judges.",
};

const STEPS = [
  {
    num: 1,
    actor: "Citizen",
    title: "Submit an emergency request",
    description:
      "Navigate to the Citizen Portal. Fill in the caller name, phone number, location, emergency type, complaint, and tick the consent checkbox. Submit — no account required. The system creates an incident and issues a reference number.",
    link: "/report",
    linkLabel: "Open Citizen Portal →",
    badge: "Public — no login",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    num: 2,
    actor: "System",
    title: "Incident routed to response agent",
    description:
      "The system creates the incident record with status: new, assigns it to the response agent's organisation, and makes it immediately visible in the agent's incident queue.",
    link: null,
    linkLabel: null,
    badge: "Automated",
    badgeColor: "bg-gray-100 text-gray-600 border-gray-200",
  },
  {
    num: 3,
    actor: "Response Agent",
    title: "Agent reviews the incident",
    description:
      "Sign in as the response agent. The incident queue shows all active incidents for the organisation. Click the new incident to open the detail view — caller information, location, complaint, and triage data are all visible.",
    link: "/dashboard/login",
    linkLabel: "Sign in as Agent →",
    badge: "Requires: response_agent login",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
  },
  {
    num: 4,
    actor: "AI Copilot",
    title: "Query the AI Emergency Copilot",
    description:
      "From the incident detail view, open the AI Copilot panel. Type a plain-language query such as: \"Which hospitals near Lagos Island can handle a cardiac emergency right now?\" The IBM watsonx.ai Granite 4.0 model returns ranked, validated hospital recommendations. Every recommendation is server-side validated — hospitals with unavailable, unverified, or outdated status are excluded before and after the AI call. All suggestions are clearly labeled as AI-suggested.",
    link: "/dashboard/login",
    linkLabel: "Sign in as Agent →",
    badge: "IBM watsonx.ai Granite 4.0",
    badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
  },
  {
    num: 5,
    actor: "Response Agent",
    title: "Select a hospital",
    description:
      "The agent reviews the AI recommendations and selects a hospital. The incident status advances to hospital_selected. This is a human decision — the system cannot advance without it.",
    link: "/dashboard/login",
    linkLabel: "Sign in as Agent →",
    badge: "Human decision required",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
  },
  {
    num: 6,
    actor: "Hospital Administrator",
    title: "Hospital confirms patient acceptance",
    description:
      "Sign in as the hospital administrator. Navigate to the incident acceptance screen. The hospital admin reviews the patient details and actively confirms acceptance. This step is a blocking gate — the system prevents ambulance dispatch until a valid acceptance record exists.",
    link: "/dashboard/login",
    linkLabel: "Sign in as Hospital Admin →",
    badge: "Requires: hospital_admin login",
    badgeColor: "bg-teal-50 text-teal-700 border-teal-200",
  },
  {
    num: 7,
    actor: "Response Agent",
    title: "Dispatch an ambulance unit",
    description:
      "Back in the agent view, navigate to the dispatch screen for the incident. The system shows available ambulance units. The agent selects a unit and confirms dispatch. The incident status advances to dispatched.",
    link: "/dashboard/login",
    linkLabel: "Sign in as Agent →",
    badge: "Human decision required",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
  },
  {
    num: 8,
    actor: "System",
    title: "Clinical handover summary generated",
    description:
      "The system generates a pre-arrival clinical handover summary for the receiving hospital, containing the patient complaint, triage priority, assigned unit, and incident reference. The hospital administrator views and acknowledges receipt.",
    link: "/dashboard/login",
    linkLabel: "View as Hospital Admin →",
    badge: "Automated + human acknowledgment",
    badgeColor: "bg-gray-100 text-gray-600 border-gray-200",
  },
  {
    num: 9,
    actor: "Any stakeholder",
    title: "Review the immutable audit log",
    description:
      "Every action in the incident — citizen submission, AI suggestion, hospital selection, patient acceptance, dispatch, handover — is recorded in an append-only audit log with timestamps and actor identifiers. Source labels distinguish AI suggestions from human decisions.",
    link: "/dashboard/login",
    linkLabel: "Sign in to view audit log →",
    badge: "Immutable — no delete or update",
    badgeColor: "bg-amber-50 text-amber-700 border-amber-200",
  },
  {
    num: 10,
    actor: "System",
    title: "Incident closed",
    description:
      "The agent closes the incident. The complete record — all actions, suggestions, and decisions — is preserved in the audit log.",
    link: null,
    linkLabel: null,
    badge: "Human decision required",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
  },
];

const ROLES = [
  {
    role: "Citizen",
    email: "No account required",
    access: "Public intake form at /report. Submit emergencies without login.",
    color: "emerald",
  },
  {
    role: "Response Agent (Org A)",
    email: "emeka.agent@rapidresponse-ng.synthetic",
    access: "Incident queue, incident detail, AI copilot, dispatch controls, audit log.",
    color: "blue",
  },
  {
    role: "Hospital Administrator",
    email: "ngozi.admin@sunrise-synthetic.ng",
    access: "Patient acceptance, hospital availability updates, handover acknowledgment.",
    color: "teal",
  },
  {
    role: "Organisation Administrator (Org A)",
    email: "adaeze.orgadmin@rapidresponse-ng.synthetic",
    access: "Organisation profile and user list (read-only in MVP).",
    color: "gray",
  },
  {
    role: "Response Agent (Org B — 112 Partner)",
    email: "tunde.agent@lagos112.synthetic",
    access: "Demonstrates multi-organisation data isolation (Scenario B).",
    color: "gray",
  },
];

export default function GuidePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Prototype notice */}
      <div className="bg-amber-50 border-b border-amber-200">
        <p className="text-center text-xs text-amber-700 py-2 px-4">
          <strong>Prototype demonstration system.</strong> All patients, hospitals, incidents and organisations are entirely fictional. This is not a real emergency service.
        </p>
      </div>

      {/* Header */}
      <header className="bg-[#0D1B2A] text-white px-4 py-5">
        <div className="mx-auto max-w-4xl flex items-center justify-between">
          <div>
            <Link href="/" className="text-xs text-blue-300 hover:text-white transition mb-1 inline-block">
              ← Back to home
            </Link>
            <h1 className="text-xl font-bold">Judge&rsquo;s Guide</h1>
            <p className="text-sm text-blue-200 mt-0.5">Royalty Rescue AI — 2026 IBM AI Builders Challenge · AI for Good</p>
          </div>
          <div className="hidden sm:block text-right text-xs text-blue-300 space-y-1">
            <p>Founder: <span className="text-white">Chinonye V. Chukwukere</span></p>
            <p>Primary tool: <span className="text-[#C9A84C] font-medium">IBM Bob</span></p>
            <p>AI: <span className="text-[#C9A84C] font-medium">IBM watsonx.ai Granite 4.0</span></p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-10 space-y-14">

        {/* What this is */}
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-3">What this prototype demonstrates</h2>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 text-sm text-gray-700 leading-relaxed space-y-3">
            <p>
              Royalty Rescue AI is an AI-assisted emergency medical response coordination platform built for Nigeria. It connects citizens reporting emergencies, trained human response agents, hospital administrators, and ambulance dispatchers through a shared coordination workspace — supported by an IBM watsonx.ai Granite 4.0 AI copilot.
            </p>
            <p>
              The prototype demonstrates a complete 10-step emergency coordination workflow: from public citizen intake through AI-assisted hospital matching, human-led dispatch, clinical handover, and an immutable audit trail. Every consequential decision requires explicit human approval.
            </p>
            <p>
              <strong>This prototype uses entirely synthetic data.</strong> All hospitals, patients, incidents, organisations, and ambulance units are fictional and are clearly labeled throughout the application. The prototype does not connect to live emergency services or Nigeria&rsquo;s 112 infrastructure.
            </p>
          </div>
        </section>

        {/* Demo accounts */}
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-3">Demo Accounts</h2>
          <p className="text-sm text-gray-600 mb-4">
            All staff accounts use the same demo password. Demo credentials are provided privately to authorised judges. The login page is at{" "}
            <Link href="/dashboard/login" className="text-blue-700 underline hover:text-blue-900">
              /dashboard/login
            </Link>
            . Enter your assigned email address and the provided password.
          </p>
          <div className="rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide">
                <tr>
                  <th className="px-4 py-3 text-left">Role</th>
                  <th className="px-4 py-3 text-left">Email</th>
                  <th className="px-4 py-3 text-left hidden md:table-cell">Access</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {ROLES.map((r) => (
                  <tr key={r.role} className="hover:bg-gray-50 transition">
                    <td className="px-4 py-3 font-medium text-gray-900 align-top">{r.role}</td>
                    <td className="px-4 py-3 font-mono text-xs text-gray-700 align-top">{r.email}</td>
                    <td className="px-4 py-3 text-gray-500 hidden md:table-cell align-top">{r.access}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-gray-400 italic">
            The Agent and Hospital Administrator portals share the same login page at /dashboard/login. Access is determined by the authenticated user&rsquo;s assigned role.
          </p>
        </section>

        {/* Step-by-step walkthrough */}
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-6">Step-by-Step Prototype Walkthrough</h2>
          <div className="space-y-5">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="rounded-xl border border-gray-200 bg-white p-5"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-9 h-9 rounded-full bg-[#0D1B2A] text-white flex items-center justify-center text-sm font-bold">
                    {step.num}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="text-sm font-bold text-gray-900">{step.title}</h3>
                      <span className={`inline-block rounded-full border px-2 py-0.5 text-xs font-medium ${step.badgeColor}`}>
                        {step.badge}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 font-medium mb-2">Actor: {step.actor}</p>
                    <p className="text-sm text-gray-700 leading-relaxed">{step.description}</p>
                    {step.link && (
                      <Link
                        href={step.link}
                        className="inline-block mt-3 text-sm font-semibold text-blue-700 hover:text-blue-900 transition"
                      >
                        {step.linkLabel}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* IBM Technologies */}
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-3">IBM Technologies</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                name: "IBM Bob",
                detail: "Primary tool for the entire project lifecycle — planning, design, implementation, testing, and deployment.",
                color: "bg-[#C9A84C]/10 border-[#C9A84C]/30 text-[#7a5a00]",
              },
              {
                name: "IBM watsonx.ai Granite 4.0",
                detail: "Powers the AI Emergency Copilot. Model: ibm/granite-4-h-small. RAG pattern with mandatory dual-pass server-side hospital eligibility validation.",
                color: "bg-purple-50 border-purple-200 text-purple-800",
              },
              {
                name: "IBM Cloud Code Engine",
                detail: "Hosts the containerized Next.js application (us-east). Auto-scales 0–3 instances.",
                color: "bg-blue-50 border-blue-200 text-blue-800",
              },
              {
                name: "IBM Container Registry",
                detail: "Stores the Docker image: us.icr.io/rrai-prototype/rrai-app:latest (us-south).",
                color: "bg-blue-50 border-blue-200 text-blue-800",
              },
            ].map((tech) => (
              <div key={tech.name} className={`rounded-xl border p-4 ${tech.color}`}>
                <p className="text-sm font-bold mb-1">{tech.name}</p>
                <p className="text-xs leading-relaxed">{tech.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* AI Safety */}
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-3">AI Safety & Human Oversight</h2>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 text-sm text-gray-700 space-y-2 leading-relaxed">
            <p><strong className="text-gray-900">Dual-pass server-side validation:</strong> Before calling IBM watsonx.ai, the Hospital Eligibility Validation Service removes all hospitals with unavailable, pending, or outdated status. After the AI responds, every hospital named in the output is re-validated. No ineligible hospital can appear in a recommendation regardless of AI output.</p>
            <p><strong className="text-gray-900">Human-in-the-loop:</strong> Hospital selection (step 5), patient acceptance (step 6), ambulance dispatch (step 7), and handover acknowledgment (step 8) all require explicit human action. The system cannot advance any of these steps autonomously.</p>
            <p><strong className="text-gray-900">Dispatch gate:</strong> The API returns 422 DISPATCH_BLOCKED if no valid patient acceptance record exists. This cannot be bypassed.</p>
            <p><strong className="text-gray-900">Immutable audit log:</strong> No UPDATE or DELETE privilege exists on audit_log_entries for any role, including service_role. An immutability trigger enforces this at the database level.</p>
            <p><strong className="text-gray-900">AI labeling:</strong> All AI-generated content is labeled &ldquo;AI Suggested&rdquo; in the interface. Human decisions are labeled &ldquo;Agent Confirmed&rdquo;.</p>
          </div>
        </section>

        {/* Quick links */}
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-3">Quick Links</h2>
          <div className="flex flex-wrap gap-3 text-sm">
            <Link href="/report" className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-emerald-700 font-medium hover:bg-emerald-100 transition">
              Citizen Portal →
            </Link>
            <Link href="/dashboard/login" className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-blue-700 font-medium hover:bg-blue-100 transition">
              Staff Login →
            </Link>
            <a href="https://youtu.be/e-QEgoelSyQ" target="_blank" rel="noopener noreferrer" className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-2 text-amber-700 font-medium hover:bg-amber-100 transition">
              Demo Video ↗
            </a>
            <a href="https://github.com/chinonyechukwukere-prog/RoyaltyRescueAI-RRAI" target="_blank" rel="noopener noreferrer" className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 text-gray-700 font-medium hover:bg-gray-100 transition">
              GitHub Repository ↗
            </a>
            <Link href="/" className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 text-gray-700 font-medium hover:bg-gray-100 transition">
              ← Back to Home
            </Link>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-[#0D1B2A] text-white/60 text-xs px-4 py-5 mt-10">
        <div className="mx-auto max-w-4xl text-center space-y-1">
          <p>Royalty Rescue AI · 2026 IBM AI Builders Challenge · AI for Good · North America</p>
          <p>Chinonye V. Chukwukere · Founder & Product Lead</p>
        </div>
      </footer>
    </div>
  );
}
