import { useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  Loader2,
  RotateCcw,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { analyzeClientRequest, ApiError } from "../lib/api";
import type { AnalyzeResponse } from "../types/analysis";
import { RequirementCard } from "./RequirementCard";
import { QuestionsTab } from "./QuestionsTab";
import { BriefTab } from "./BriefTab";

const MAX_INPUT_LENGTH = 8000;

export const EXAMPLE_REQUEST =
  "Build a modern website for my business. It should be mobile-friendly, look professional and be completed quickly.";

type ResultTab = "overview" | "requirements" | "questions" | "brief";

interface WorkspaceProps {
  initialText?: string;
  isExampleInitial?: boolean;
  onBackToLanding: () => void;
}

export function Workspace({
  initialText = "",
  isExampleInitial = false,
  onBackToLanding,
}: WorkspaceProps) {
  const [inputText, setInputText] = useState(initialText);
  const [isExampleLoaded, setIsExampleLoaded] = useState(isExampleInitial);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalyzeResponse | null>(null);
  const [activeTab, setActiveTab] = useState<ResultTab>("overview");

  const handleAnalyze = async () => {
    const trimmed = inputText.trim();
    if (!trimmed) {
      setError("Please enter a client request before analyzing.");
      return;
    }
    if (trimmed.length > MAX_INPUT_LENGTH) {
      setError(
        `Client request exceeds the maximum length of ${MAX_INPUT_LENGTH} characters.`
      );
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const data = await analyzeClientRequest(trimmed);
      setResult(data);
      setActiveTab("overview");
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError(
          "Could not reach the analysis service. Please check your connection and try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLoadExample = () => {
    setInputText(EXAMPLE_REQUEST);
    setIsExampleLoaded(true);
    setError(null);
  };

  const handleReset = () => {
    setInputText("");
    setIsExampleLoaded(false);
    setError(null);
    setResult(null);
    setActiveTab("overview");
  };

  const needsReviewRequirements = result?.needs_review_requirements ?? [];

  const allRequirements = result
    ? [
        ...result.confirmed_requirements,
        ...result.unclear_requirements,
        ...result.missing_information,
        ...needsReviewRequirements,
      ]
    : [];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF9] text-[#18181B]">
      {/* Top Bar */}
      <header className="border-b border-zinc-200 bg-white sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToLanding}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-900 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Home
            </button>
            <span className="text-zinc-300">/</span>
                        <div className="flex items-center gap-2.5 group select-none">
              <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-teal-600 via-teal-700 to-emerald-800 text-white flex items-center justify-center shadow-md shadow-teal-700/25 ring-1 ring-teal-400/40 transition-all duration-300 group-hover:scale-105 group-hover:-rotate-3">
                <svg
                  className="w-4.5 h-4.5 text-white"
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
                <span className="font-extrabold text-base tracking-tight text-zinc-900 leading-tight">
                  Brief<span className="text-teal-700">Ready</span>{" "}
                  <span className="font-semibold text-zinc-500 text-xs">
                    Workspace
                  </span>
                </span>
                <span className="text-[10px] font-medium text-zinc-500 tracking-wide">
                  AI Scope &amp; Brief Guardrail
                </span>
              </div>
            </div>

          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs font-medium text-zinc-700 hover:bg-zinc-50 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset workspace
          </button>
        </div>
      </header>

      {/* Main 2-panel Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Panel: Client Request Input */}
        <section
          aria-label="Client request input"
          className="lg:col-span-5 rounded-xl border border-zinc-200 bg-white p-5 shadow-2xs"
        >
          <div className="flex items-center justify-between gap-2 mb-3">
            <h1 className="text-base font-semibold text-zinc-900">
              Client Request
            </h1>
            <button
              type="button"
              onClick={handleLoadExample}
              disabled={loading}
              className="inline-flex items-center gap-1 text-xs font-medium text-teal-700 hover:text-teal-800 disabled:opacity-50 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Load example
            </button>
          </div>

          {isExampleLoaded && (
            <div className="mb-3 px-3 py-2 rounded-lg bg-teal-50 border border-teal-200 text-xs text-teal-800">
              Illustrative example loaded. Click{" "}
              <strong>Analyze Request</strong> to run the AI review.
            </div>
          )}

          <label htmlFor="client-request-input" className="sr-only">
            Paste client project request
          </label>
          <textarea
            id="client-request-input"
            rows={10}
            value={inputText}
            onChange={(e) => {
              setInputText(e.target.value);
              if (isExampleLoaded) setIsExampleLoaded(false);
              if (error) setError(null);
            }}
            placeholder="Paste an email, chat message, or project note from your client..."
            className="w-full rounded-lg border border-zinc-300 bg-zinc-50/40 px-3.5 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:border-teal-600 focus:outline-none resize-y"
          />

          <div className="mt-2 flex items-center justify-between text-xs text-zinc-500">
            <span>
              {inputText.length.toLocaleString()} /{" "}
              {MAX_INPUT_LENGTH.toLocaleString()} characters
            </span>
            {inputText.length > 0 && (
              <button
                type="button"
                onClick={handleReset}
                disabled={loading}
                className="text-zinc-500 hover:text-zinc-800 cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {error && (
            <div
              role="alert"
              className="mt-3 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800 flex items-start gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <div className="flex-1">
                <p>{error}</p>
                <button
                  type="button"
                  onClick={handleAnalyze}
                  className="mt-1.5 font-semibold underline hover:no-underline cursor-pointer"
                >
                  Retry analysis
                </button>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={handleAnalyze}
            disabled={loading}
            className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-teal-700 text-white text-sm font-semibold hover:bg-teal-800 disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Analyzing request...
              </>
            ) : (
              "Analyze Request"
            )}
          </button>

          <p className="mt-3 text-[11px] text-zinc-500 leading-relaxed">
            BriefReady sends submitted text to its AI processing service for
            analysis. Avoid entering passwords, confidential credentials, or
            highly sensitive personal information.
          </p>
        </section>

        {/* Right Panel: Analysis Results */}
        <section
          aria-label="Analysis results"
          className="lg:col-span-7 space-y-4"
        >
          {!result && !loading && (
            <div className="rounded-xl border border-dashed border-zinc-300 bg-white p-10 text-center">
              <h2 className="text-base font-semibold text-zinc-900">
                No analysis yet
              </h2>
              <p className="mt-1.5 text-sm text-zinc-600 max-w-md mx-auto">
                Paste a client request on the left and click{" "}
                <strong>Analyze Request</strong> to extract confirmed
                requirements, unclear wording, missing details, and an editable
                project brief.
              </p>
            </div>
          )}

          {loading && (
            <div
              aria-live="polite"
              className="rounded-xl border border-zinc-200 bg-white p-10 text-center"
            >
              <Loader2 className="w-6 h-6 animate-spin text-teal-700 mx-auto" />
              <p className="mt-3 text-sm font-medium text-zinc-900">
                Analyzing client request...
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                Extracting requirements and verifying source quotations.
              </p>
            </div>
          )}

          {result && !loading && (
            <>
              {/* Verification warnings if any */}
              {result.verification_warnings.length > 0 && (
                <div
                  role="status"
                  className="rounded-xl border border-orange-200 bg-orange-50 p-3.5 text-xs text-orange-900 flex items-start gap-2.5"
                >
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-orange-700" />
                  <div>
                    <p className="font-semibold">
                      Some findings require human review
                    </p>
                    <ul className="mt-1 list-disc list-inside space-y-0.5">
                      {result.verification_warnings.map((w, i) => (
                        <li key={i}>{w}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Tabs */}
              <div
                role="tablist"
                aria-label="Analysis sections"
                className="flex flex-wrap gap-1.5 border-b border-zinc-200 pb-2"
              >
                {(
                  [
                    { id: "overview", label: "Overview" },
                    {
                      id: "requirements",
                      label: `Requirements (${allRequirements.length})`,
                    },
                    {
                      id: "questions",
                      label: `Questions (${result.clarification_questions.length})`,
                    },
                    { id: "brief", label: "Project Brief" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      activeTab === tab.id
                        ? "bg-teal-700 text-white"
                        : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Panels */}
              {activeTab === "overview" && (
                <div className="space-y-4">
                  <div className="rounded-xl border border-zinc-200 bg-white p-5">
                    <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Request Summary
                    </h2>
                    <p className="mt-2 text-sm text-zinc-800 leading-relaxed">
                      {result.request_summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4">
                      <p className="text-xs font-medium text-emerald-800">
                        Confirmed
                      </p>
                      <p className="mt-1 text-2xl font-bold text-emerald-900">
                        {result.confirmed_requirements.length}
                      </p>
                    </div>
                    <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4">
                      <p className="text-xs font-medium text-amber-800">
                        Unclear
                      </p>
                      <p className="mt-1 text-2xl font-bold text-amber-900">
                        {result.unclear_requirements.length}
                      </p>
                    </div>
                    <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-4">
                      <p className="text-xs font-medium text-rose-800">
                        Missing
                      </p>
                      <p className="mt-1 text-2xl font-bold text-rose-900">
                        {result.missing_information.length}
                      </p>
                    </div>
                    <div className="rounded-xl border border-orange-200 bg-orange-50/40 p-4">
                      <p className="text-xs font-medium text-orange-800">
                        Needs Review
                      </p>
                      <p className="mt-1 text-2xl font-bold text-orange-900">
                        {needsReviewRequirements.length}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-zinc-500">
                    Note: Source verification only confirms that quoted wording
                    appears in the original request—it does not guarantee
                    semantic correctness. Always review AI-generated
                    interpretations before finalizing project scope.
                  </p>
                </div>
              )}

              {activeTab === "requirements" && (
                <div className="space-y-3">
                  {allRequirements.length === 0 ? (
                    <div className="rounded-xl border border-zinc-200 bg-white p-8 text-center text-sm text-zinc-600">
                      No requirements were extracted from this request.
                    </div>
                  ) : (
                    allRequirements.map((item) => (
                      <RequirementCard key={item.id} item={item} />
                    ))
                  )}
                </div>
              )}

              {activeTab === "questions" && (
                <QuestionsTab
                  questions={result.clarification_questions}
                  onChange={(updated) =>
                    setResult({ ...result, clarification_questions: updated })
                  }
                />
              )}

              {activeTab === "brief" && (
                <BriefTab
                  brief={result.generated_brief}
                  deliverables={result.deliverables}
                  questions={result.clarification_questions}
                  onBriefChange={(updatedBrief) =>
                    setResult({ ...result, generated_brief: updatedBrief })
                  }
                  onDeliverablesChange={(updatedDeliverables) =>
                    setResult({ ...result, deliverables: updatedDeliverables })
                  }
                />
              )}
            </>
          )}
        </section>
      </main>
    </div>
  );
}
