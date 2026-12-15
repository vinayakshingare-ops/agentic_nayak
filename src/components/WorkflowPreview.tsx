import { CheckCircle2, FileSpreadsheet, Inbox, MessageSquare } from "lucide-react";

/**
 * Oslo-inspired browser-framed preview showing an example automated workflow.
 * Explicitly labeled as an example workflow with no fake client claims.
 */
export function WorkflowPreview() {
  return (
    <div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-3xl border border-amber-200/80 bg-surface-card shadow-card sm:mt-12">
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-slate-100 bg-surface-subtle px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        </div>
        <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-navy-600">
          Example workflow • Lead &amp; reply automation
        </span>
        <span className="hidden items-center gap-1.5 text-xs font-medium text-emerald-700 sm:inline-flex">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Running
        </span>
      </div>

      {/* Workflow steps */}
      <div className="grid gap-4 p-5 sm:grid-cols-3 sm:p-7">
        <div className="group rounded-2xl border border-emerald-200/70 bg-gradient-to-br from-emerald-50/70 via-white to-white p-4 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
          <div className="flex items-center justify-between">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 transition-transform duration-300 group-hover:scale-105">
              <Inbox className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-xs font-semibold text-navy-600">Step 1</span>
          </div>
          <h3 className="mt-3 text-sm font-semibold text-navy">
            Enquiry arrives
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-navy-600">
            A customer sends a question by form, email, or WhatsApp.
          </p>
        </div>

        <div className="group rounded-2xl border border-pink-200/80 bg-gradient-to-br from-pink-50/90 via-rose-50/40 to-[#FFFDF5] p-4 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
          <div className="flex items-center justify-between">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-pink-100 text-pink-700 transition-transform duration-300 group-hover:scale-105">
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-xs font-semibold text-navy-600">Step 2</span>
          </div>
          <h3 className="mt-3 text-sm font-semibold text-navy">
            Agent prepares reply
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-navy-600">
            Reads your pricing rules and drafts a clear reply for quick approval.
          </p>
        </div>

        <div className="group rounded-2xl border border-teal-200/70 bg-gradient-to-br from-teal-50/70 via-white to-white p-4 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
          <div className="flex items-center justify-between">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-100 text-teal-700 transition-transform duration-300 group-hover:scale-105">
              <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-xs font-semibold text-navy-600">Step 3</span>
          </div>
          <h3 className="mt-3 text-sm font-semibold text-navy">
            Sheet &amp; team updated
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-navy-600">
            Lead details are logged automatically and your phone gets a summary.
          </p>
        </div>
      </div>

      {/* Bottom status strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-white px-5 py-3 text-xs text-navy-600 sm:px-7">
        <span className="inline-flex items-center gap-1.5 font-medium text-navy">
          <CheckCircle2 className="h-4 w-4 text-accent" aria-hidden="true" />
          You stay in control of final approvals
        </span>
        <span>Built around your existing tools</span>
      </div>
    </div>
  );
}
