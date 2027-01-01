import { useState } from "react";




import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  FileText,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

interface LandingPageProps {
  onStartAnalyzing: () => void;
  onTryExample: () => void;
}

export function LandingPage({
  onStartAnalyzing,
  onTryExample,
}: LandingPageProps) 
{
  const [previewMode, setPreviewMode] = useState<"output" | "raw">("output");

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF9] text-[#18181B]">
      {/* Header */}
            {/* Header */}
      <header className="border-b border-zinc-200/80 bg-white/85 backdrop-blur-md sticky top-0 z-20 transition-all">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer select-none">
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-teal-600 via-teal-700 to-emerald-800 text-white flex items-center justify-center shadow-md shadow-teal-700/25 ring-1 ring-teal-400/40 transition-all duration-300 group-hover:scale-105 group-hover:-rotate-3 group-hover:shadow-lg group-hover:shadow-teal-600/35">
              {/* Custom Document + Checkmark SVG Logo */}
              <svg
                className="w-5 h-5 text-white transition-transform duration-300 group-hover:scale-110"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <path d="m9 15 2 2 4-4" />
              </svg>
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-white animate-pulse" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-tight text-zinc-900">
                  Brief<span className="text-teal-700">Ready</span>
                </span>
              </div>
              <span className="text-[11px] font-medium text-zinc-500 tracking-wide -mt-0.5">
                AI Scope &amp; Brief Guardrail
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onStartAnalyzing}
            className="group relative inline-flex items-center gap-2 px-4.5 py-2.5 rounded-xl bg-gradient-to-r from-teal-700 to-teal-600 text-white text-sm font-semibold shadow-sm hover:from-teal-800 hover:to-teal-700 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-4px_rgba(13,148,136,0.45)] active:translate-y-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 cursor-pointer"
          >
            <span>Open Workspace</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>
      </header>

       


      <main className="flex-1">
        {/* Hero */}
                {/* Hero */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-14 sm:pt-24 sm:pb-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-medium mb-6 hover:bg-teal-100/80 transition-colors">
              <ShieldCheck className="w-3.5 h-3.5 animate-pulse" />
              Evidence-linked requirement review
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 leading-[1.15]">
              Turn vague client requests into clear project briefs.
            </h1>
            <p className="mt-5 text-lg sm:text-xl text-zinc-600 leading-relaxed max-w-2xl">
              Identify what is confirmed, what needs clarification, and what is
              missing before development begins.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onStartAnalyzing}
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-teal-700 text-white text-sm font-semibold hover:bg-teal-800 hover:-translate-y-0.5 hover:shadow-[0_10px_25px_-6px_rgba(13,148,136,0.45)] active:translate-y-0 transition-all duration-200 shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 cursor-pointer"
              >
                Start analyzing
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={onTryExample}
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white border border-zinc-300 text-zinc-800 text-sm font-semibold hover:bg-zinc-50 hover:border-teal-400 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-teal-700 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
                Try an example
              </button>
            </div>
          </div>

          {/* Product Preview */}
          <div className="mt-14 rounded-xl border border-zinc-200 bg-white shadow-sm hover:border-teal-300/80 hover:shadow-[0_14px_35px_-10px_rgba(13,148,136,0.18)] transition-all duration-300 overflow-hidden">
                       <div className="border-b border-zinc-200 bg-zinc-50/80 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-medium text-zinc-600">
                <FileText className="w-4 h-4 text-teal-700" />
                <span>Interactive Sample Review</span>
              </div>
              <div className="inline-flex rounded-lg border border-zinc-200 bg-zinc-100 p-0.5">
                <button
                  type="button"
                  onClick={() => setPreviewMode("raw")}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all cursor-pointer ${
                    previewMode === "raw"
                      ? "bg-white text-zinc-900 shadow-2xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  1. Raw Client Message
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode("output")}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all cursor-pointer ${
                    previewMode === "output"
                      ? "bg-teal-700 text-white shadow-2xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  2. BriefReady Output
                </button>
              </div>
            </div>

            {previewMode === "raw" ? (
              <div className="p-6 sm:p-8 bg-zinc-50/40">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">
                  Incoming Client Email / Chat
                </p>
                <blockquote className="p-4 rounded-lg bg-white border border-zinc-200 text-sm sm:text-base text-zinc-800 italic shadow-2xs">
                  “Build a modern website for my business. It should be
                  mobile-friendly, look professional and be completed quickly.”
                </blockquote>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="text-zinc-500">
                    29 words — looks simple, but hides 5+ critical scope gaps.
                  </span>
                  <button
                    type="button"
                    onClick={() => setPreviewMode("output")}
                    className="font-semibold text-teal-700 hover:text-teal-800 underline cursor-pointer"
                  >
                    See BriefReady breakdown →
                  </button>
                </div>
              </div>
            ) : (

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-zinc-200">
              <div className="group p-5 hover:bg-emerald-50/40 transition-colors duration-200">
                <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-3">
                  <CheckCircle2 className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
                  Confirmed
                </div>
                <p className="font-medium text-sm text-zinc-900">
                  Mobile-friendly website
                </p>
                <p className="mt-1 text-xs text-zinc-600">
                  Explicitly requested to work well on mobile devices.
                </p>
                <blockquote className="mt-3 pl-3 border-l-2 border-emerald-400 text-xs text-zinc-700 italic bg-emerald-50/50 py-1.5 pr-2 rounded-r transition-transform duration-200 group-hover:translate-x-1">
                  “It should be mobile-friendly”
                </blockquote>
              </div>

              <div className="group p-5 hover:bg-amber-50/40 transition-colors duration-200">
                <div className="flex items-center gap-2 text-amber-700 text-xs font-semibold uppercase tracking-wider mb-3">
                  <AlertTriangle className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
                  Unclear
                </div>
                <p className="font-medium text-sm text-zinc-900">
                  “Completed quickly”
                </p>
                <p className="mt-1 text-xs text-zinc-600">
                  Subjective timeline without a target launch date.
                </p>
                <blockquote className="mt-3 pl-3 border-l-2 border-amber-400 text-xs text-zinc-700 italic bg-amber-50/50 py-1.5 pr-2 rounded-r transition-transform duration-200 group-hover:translate-x-1">
                  “and be completed quickly.”
                </blockquote>
              </div>

              <div className="group p-5 hover:bg-rose-50/40 transition-colors duration-200">
                <div className="flex items-center gap-2 text-rose-700 text-xs font-semibold uppercase tracking-wider mb-3">
                  <HelpCircle className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
                  Missing
                </div>
                <p className="font-medium text-sm text-zinc-900">
                  Required pages & content ownership
                </p>
                <p className="mt-1 text-xs text-zinc-600">
                  No page list, copywriting responsibility, or budget stated.
                </p>
                <p className="mt-3 text-xs text-zinc-500 transition-colors duration-200 group-hover:text-rose-700">
                  Clarification question generated automatically.
                </p>
              </div>
            </div>
             )}
          </div>
        </section>
        

         

        {/* How it works */}
        <section className="border-t border-zinc-200 bg-white py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="text-xl sm:text-2xl font-semibold text-zinc-900 tracking-tight">
              How it works
            </h2>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  step: "1",
                  title: "Paste the client request",
                  desc: "Drop in an email, message, or rough project note—no account required.",
                },
                {
                  step: "2",
                  title: "Review evidence-linked requirements",
                  desc: "See what is confirmed, what is ambiguous, and what is missing, with verified source quotes.",
                },
                {
                  step: "3",
                  title: "Edit and share the final brief",
                  desc: "Refine clarification questions, deliverables, and the project brief, then copy and send.",
                },
                            ].map((item) => (
                <div
                  key={item.step}
                  className="group relative p-6 rounded-xl border border-zinc-200 bg-[#FAFAF9] transition-all duration-300 hover:-translate-y-1.5 hover:bg-white hover:border-teal-400 hover:shadow-[0_12px_30px_-8px_rgba(13,148,136,0.22)] cursor-default"
                >
                  <div className="w-8 h-8 rounded-full bg-teal-700 text-white text-xs font-semibold flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-teal-600 group-hover:shadow-[0_0_16px_rgba(13,148,136,0.5)]">
                    {item.step}
                  </div>
                  <h3 className="mt-4 font-semibold text-base text-zinc-900 transition-colors duration-200 group-hover:text-teal-800">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}



              
            </div>
          </div>
        </section>




                      {/* Why Use BriefReady */}
        <section className="border-t border-zinc-200 bg-[#FAFAF9] py-14">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="text-lg sm:text-xl font-semibold text-zinc-900 tracking-tight mb-6">
              Why use BriefReady?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-6 rounded-xl border border-teal-200/80 bg-white hover:border-teal-400 transition-colors">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-800">
                  Zero Silent Assumptions
                </span>
                <p className="mt-2 text-sm text-zinc-700 leading-relaxed">
                  Every confirmed requirement is verified against exact client
                  wording, while missing tech stacks, pages, and timelines stay
                  clearly marked as{" "}
                  <strong className="text-teal-900">To be confirmed</strong>.
                </p>
              </div>
              <div className="p-6 rounded-xl border border-teal-200/80 bg-teal-50/40 hover:border-teal-400 transition-colors">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-800">
                  Faster Client Alignment
                </span>
                <p className="mt-2 text-sm text-zinc-800 leading-relaxed">
                  Turns messy emails and chats into prioritized clarification
                  questions and an editable brief—cutting down scope creep and
                  unpaid rework before coding starts.
                </p>
              </div>
            </div>
          </div>
        </section>



                {/* Generic AI vs BriefReady Comparison */}
        {/* <section className="border-t border-zinc-200 bg-[#FAFAF9] py-14">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="text-lg sm:text-xl font-semibold text-zinc-900 tracking-tight mb-6">
              Why not just use a general AI chat?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-6 rounded-xl border border-rose-200/80 bg-rose-50/30">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-700">
                  Generic AI Assistants
                </span>
                <p className="mt-2 text-sm text-zinc-700 leading-relaxed">
                  Silently invents tech stacks, page counts, and timelines that
                  the client never agreed to—causing costly rework later.
                </p>
              </div>
              <div className="p-6 rounded-xl border border-teal-200/80 bg-teal-50/40 hover:border-teal-400 transition-colors">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-800">
                  BriefReady Guardrail
                </span>
                <p className="mt-2 text-sm text-zinc-800 leading-relaxed">
                  Verifies every confirmed item against exact source quotes and
                  marks every missing decision as{" "}
                  <strong className="text-teal-900">To be confirmed</strong>.
                </p>
              </div>
            </div>
          </div>
        </section> */}


        {/* Final CTA */}
        <section className="border-t border-zinc-200 py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-zinc-900">
                Ready to review your first client request?
              </h2>
              <p className="mt-1.5 text-sm text-zinc-600">
                Never silently convert an assumption into a confirmed requirement.
              </p>
            </div>
                       <button
              type="button"
              onClick={onStartAnalyzing}
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-gradient-to-r from-teal-700 to-teal-600 text-white text-sm font-semibold shadow-sm hover:from-teal-800 hover:to-teal-700 hover:-translate-y-0.5 hover:shadow-[0_10px_25px_-6px_rgba(13,148,136,0.45)] active:translate-y-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 cursor-pointer shrink-0"
            >
              <span>Start analyzing</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-white py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500">
          <span>BriefReady — Built by CodePluse Duo</span>
          <span>Anurag Pandey &amp; Nidhi Chauhan</span>
        </div>
      </footer>
    </div>
  );
}
