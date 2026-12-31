import { useState } from "react";

import { Check, Copy, Trash2 } from "lucide-react";
import type { ClarificationQuestion } from "../types/analysis";
import { copyToClipboard } from "../lib/clipboard";

interface QuestionsTabProps {
  questions: ClarificationQuestion[];
  onChange: (questions: ClarificationQuestion[]) => void;
}

const PRIORITY_STYLES = {
  high: "bg-rose-50 text-rose-800 border-rose-200",
  medium: "bg-amber-50 text-amber-800 border-amber-200",
  low: "bg-zinc-100 text-zinc-700 border-zinc-200",
} as const;

export function QuestionsTab({ questions, onChange }: QuestionsTabProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const handleUpdate = (id: string, text: string) => {
    onChange(
      questions.map((q) => (q.id === id ? { ...q, question: text } : q))
    );
  };

  const handleRemove = (id: string) => {
    onChange(questions.filter((q) => q.id !== id));
  };

  const handleCopyOne = async (q: ClarificationQuestion) => {
    const ok = await copyToClipboard(q.question);
    if (ok) {
      setCopiedId(q.id);
      setTimeout(() => setCopiedId(null), 1800);
    }
  };

  const handleCopyAll = async () => {
    const text = questions
      .map((q, idx) => `${idx + 1}. [${q.impact_area.toUpperCase()}] ${q.question}`)
      .join("\n");
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 1800);
    }
  };

  if (questions.length === 0) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-8 text-center">
        <p className="text-sm font-medium text-zinc-900">
          No clarification questions remaining
        </p>
        <p className="mt-1 text-xs text-zinc-500">
          All questions were removed or none were generated for this request.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-zinc-600">
          Edit or remove questions before sending them to your client.
        </p>
        <button
          type="button"
          onClick={handleCopyAll}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-300 bg-white text-xs font-medium text-zinc-800 hover:bg-zinc-50 transition-colors cursor-pointer"
        >
          {copiedAll ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-700" />
              Copied all
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              Copy all questions
            </>
          )}
        </button>
      </div>

      <div className="space-y-3">
        {questions.map((q, index) => (
          <div
            key={q.id}
            className="rounded-xl border border-zinc-200 bg-white p-4 shadow-2xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-zinc-500">
                  Q{index + 1}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-zinc-100 text-zinc-700 text-xs font-medium capitalize">
                  {q.impact_area}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-md border text-xs font-medium capitalize ${PRIORITY_STYLES[q.priority]}`}
                >
                  {q.priority} priority
                </span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleCopyOne(q)}
                  aria-label={`Copy question ${index + 1}`}
                  className="p-1.5 rounded-md text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors cursor-pointer"
                >
                  {copiedId === q.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleRemove(q.id)}
                  aria-label={`Remove question ${index + 1}`}
                  className="p-1.5 rounded-md text-zinc-500 hover:text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <textarea
              value={q.question}
              onChange={(e) => handleUpdate(q.id, e.target.value)}
              rows={2}
              aria-label={`Clarification question ${index + 1}`}
              className="w-full rounded-lg border border-zinc-200 bg-zinc-50/50 px-3 py-2 text-sm text-zinc-900 focus:bg-white focus:border-teal-600 focus:outline-none resize-y"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
