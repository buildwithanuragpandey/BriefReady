import { useState } from "react";
import { Check, Copy, Download, Plus, Trash2 } from "lucide-react";
import type {
  ClarificationQuestion,
  DeliverableItem,
  GeneratedBrief,
} from "../types/analysis";
import { copyToClipboard } from "../lib/clipboard";

interface BriefTabProps {
  brief: GeneratedBrief;
  deliverables: DeliverableItem[];
  questions: ClarificationQuestion[];
  onBriefChange: (brief: GeneratedBrief) => void;
  onDeliverablesChange: (deliverables: DeliverableItem[]) => void;
}

export function BriefTab({
  brief,
  deliverables,
  questions,
  onBriefChange,
  onDeliverablesChange,
}: BriefTabProps) {
  const [newDeliverable, setNewDeliverable] = useState("");
  const [copied, setCopied] = useState(false);

  const toggleDeliverable = (id: string) => {
    onDeliverablesChange(
      deliverables.map((d) =>
        d.id === id ? { ...d, completed: !d.completed } : d
      )
    );
  };

  const removeDeliverable = (id: string) => {
    onDeliverablesChange(deliverables.filter((d) => d.id !== id));
  };

  const addDeliverable = () => {
    const trimmed = newDeliverable.trim();
    if (!trimmed) return;
    onDeliverablesChange([
      ...deliverables,
      { id: `del-${Date.now()}`, title: trimmed, completed: false },
    ]);
    setNewDeliverable("");
  };

  const formatMarkdownBrief = (): string => {
    const lines: string[] = [
      "# Project Brief",
      "",
      "## 1. Project Overview",
      brief.project_overview,
      "",
      "## 2. Confirmed Requirements",
      ...(brief.confirmed_summary.length > 0
        ? brief.confirmed_summary.map((s) => `- ${s}`)
        : ["- None explicitly confirmed."]),
      "",
      "## 3. Requirements Requiring Clarification",
      ...(brief.unclear_summary.length > 0
        ? brief.unclear_summary.map((s) => `- ${s}`)
        : ["- None."]),
      "",
      "## 4. Missing Information",
      ...(brief.missing_summary.length > 0
        ? brief.missing_summary.map((s) => `- ${s}`)
        : ["- None."]),
      "",
      "## 5. Proposed Deliverables Checklist",
      ...(deliverables.length > 0
        ? deliverables.map((d) => `- [${d.completed ? "x" : " "}] ${d.title}`)
        : ["- To be confirmed."]),
      "",
      "## 6. Open Questions",
      ...(questions.length > 0
        ? questions.map((q, i) => `${i + 1}. ${q.question}`)
        : ["- None."]),
      "",
      "## 7. Unresolved Notes",
      brief.unresolved_notes || "To be confirmed.",
    ];
    return lines.join("\n");
  };

  const handleCopyBrief = async () => {
    const ok = await copyToClipboard(formatMarkdownBrief());
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleDownloadMarkdown = () => {
    const blob = new Blob([formatMarkdownBrief()], {
      type: "text/markdown;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "project-brief.md";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      {/* Actions bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-zinc-600">
          AI-generated summary—review and edit any section before finalizing project scope.
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopyBrief}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-700 text-white text-xs font-medium hover:bg-teal-800 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Copied brief
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy complete brief
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleDownloadMarkdown}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-300 bg-white text-xs font-medium text-zinc-800 hover:bg-zinc-50 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export .md
          </button>
        </div>
      </div>

      {/* Project Overview */}
      <div className="rounded-xl border border-zinc-200 bg-white p-4">
        <label
          htmlFor="brief-overview"
          className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2"
        >
          1. Project Overview
        </label>
        <textarea
          id="brief-overview"
          rows={3}
          value={brief.project_overview}
          onChange={(e) =>
            onBriefChange({ ...brief, project_overview: e.target.value })
          }
          className="w-full rounded-lg border border-zinc-200 bg-zinc-50/50 px-3 py-2 text-sm text-zinc-900 focus:bg-white focus:border-teal-600 focus:outline-none resize-y"
        />
      </div>

      {/* Summaries */}
      <div className="grid grid-cols-1 gap-4">
        <div className="rounded-xl border border-zinc-200 bg-white p-4">
          <label
            htmlFor="brief-confirmed"
            className="block text-xs font-semibold uppercase tracking-wider text-emerald-700 mb-2"
          >
            2. Confirmed Requirements (one per line)
          </label>
          <textarea
            id="brief-confirmed"
            rows={3}
            value={brief.confirmed_summary.join("\n")}
            onChange={(e) =>
              onBriefChange({
                ...brief,
                confirmed_summary: e.target.value.split("\n"),
              })
            }
            className="w-full rounded-lg border border-zinc-200 bg-zinc-50/50 px-3 py-2 text-sm text-zinc-900 focus:bg-white focus:border-teal-600 focus:outline-none resize-y"
          />
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-4">
          <label
            htmlFor="brief-unclear"
            className="block text-xs font-semibold uppercase tracking-wider text-amber-700 mb-2"
          >
            3. Requirements Requiring Clarification (one per line)
          </label>
          <textarea
            id="brief-unclear"
            rows={3}
            value={brief.unclear_summary.join("\n")}
            onChange={(e) =>
              onBriefChange({
                ...brief,
                unclear_summary: e.target.value.split("\n"),
              })
            }
            className="w-full rounded-lg border border-zinc-200 bg-zinc-50/50 px-3 py-2 text-sm text-zinc-900 focus:bg-white focus:border-teal-600 focus:outline-none resize-y"
          />
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-4">
          <label
            htmlFor="brief-missing"
            className="block text-xs font-semibold uppercase tracking-wider text-rose-700 mb-2"
          >
            4. Missing Information (one per line)
          </label>
          <textarea
            id="brief-missing"
            rows={3}
            value={brief.missing_summary.join("\n")}
            onChange={(e) =>
              onBriefChange({
                ...brief,
                missing_summary: e.target.value.split("\n"),
              })
            }
            className="w-full rounded-lg border border-zinc-200 bg-zinc-50/50 px-3 py-2 text-sm text-zinc-900 focus:bg-white focus:border-teal-600 focus:outline-none resize-y"
          />
        </div>
      </div>

      {/* Deliverables Checklist */}
      <div className="rounded-xl border border-zinc-200 bg-white p-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-3">
          5. Proposed Deliverables Checklist
        </h3>
        <div className="space-y-2">
          {deliverables.map((d) => (
            <div
              key={d.id}
              className="flex items-center justify-between gap-2 rounded-lg border border-zinc-100 bg-zinc-50/60 px-3 py-2"
            >
              <label className="flex items-center gap-2.5 text-sm text-zinc-800 cursor-pointer flex-1">
                <input
                  type="checkbox"
                  checked={d.completed}
                  onChange={() => toggleDeliverable(d.id)}
                  className="h-4 w-4 rounded border-zinc-300 text-teal-700 focus:ring-teal-600"
                />
                <span className={d.completed ? "line-through text-zinc-400" : ""}>
                  {d.title}
                </span>
              </label>
              <button
                type="button"
                onClick={() => removeDeliverable(d.id)}
                aria-label={`Remove deliverable ${d.title}`}
                className="p-1 rounded text-zinc-400 hover:text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-3 flex gap-2">
          <input
            type="text"
            value={newDeliverable}
            onChange={(e) => setNewDeliverable(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addDeliverable();
              }
            }}
            placeholder="Add a deliverable item..."
            aria-label="New deliverable item"
            className="flex-1 rounded-lg border border-zinc-200 px-3 py-1.5 text-sm text-zinc-900 focus:border-teal-600 focus:outline-none"
          />
          <button
            type="button"
            onClick={addDeliverable}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-zinc-300 bg-white text-xs font-medium text-zinc-800 hover:bg-zinc-50 transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add
          </button>
        </div>
      </div>

      {/* Unresolved Notes */}
      <div className="rounded-xl border border-zinc-200 bg-white p-4">
        <label
          htmlFor="brief-unresolved"
          className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2"
        >
          6. Unresolved Fields / Notes
        </label>
        <textarea
          id="brief-unresolved"
          rows={2}
          value={brief.unresolved_notes}
          onChange={(e) =>
            onBriefChange({ ...brief, unresolved_notes: e.target.value })
          }
          className="w-full rounded-lg border border-zinc-200 bg-zinc-50/50 px-3 py-2 text-sm text-zinc-900 focus:bg-white focus:border-teal-600 focus:outline-none resize-y"
        />
      </div>
    </div>
  );
}
