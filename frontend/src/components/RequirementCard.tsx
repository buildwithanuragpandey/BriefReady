import {
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import type { RequirementItem } from "../types/analysis";

interface RequirementCardProps {
  item: RequirementItem;
}

const STATUS_CONFIG = {
  confirmed: {
    label: "Confirmed",
    icon: CheckCircle2,
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
    quoteBorder: "border-emerald-400 bg-emerald-50/40",
  },
  unclear: {
    label: "Unclear",
    icon: AlertTriangle,
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    quoteBorder: "border-amber-400 bg-amber-50/40",
  },
  missing: {
    label: "Missing",
    icon: HelpCircle,
    badgeClass: "bg-rose-50 text-rose-800 border-rose-200",
    quoteBorder: "border-rose-300 bg-rose-50/40",
  },
  needs_review: {
    label: "Needs review",
    icon: ShieldAlert,
    badgeClass: "bg-orange-50 text-orange-800 border-orange-300",
    quoteBorder: "border-orange-400 bg-orange-50/40",
  },
} as const;

export function RequirementCard({ item }: RequirementCardProps) {
  const cfg = STATUS_CONFIG[item.status] ?? STATUS_CONFIG.needs_review;
  const StatusIcon = cfg.icon;

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${cfg.badgeClass}`}
        >
          <StatusIcon className="w-3.5 h-3.5" aria-hidden="true" />
          {cfg.label}
        </span>

        {item.verification_status === "verified" && (
          <span
            className="inline-flex items-center gap-1 text-xs text-emerald-700 font-medium"
            title="Exact wording found in the original request. Please still review the AI interpretation."
          >
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            Verified in source
          </span>
        )}
        {item.verification_status === "unverified" && (
          <span
            className="inline-flex items-center gap-1 text-xs text-orange-700 font-medium"
            title="Source quote could not be matched verbatim in the original request."
          >
            <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
            Unverified quote
          </span>
        )}
      </div>

      <h4 className="mt-2.5 font-semibold text-sm text-zinc-900">
        {item.title}
      </h4>
      <p className="mt-1 text-sm text-zinc-600 leading-relaxed">
        {item.description}
      </p>

      {item.source_quote && (
        <blockquote
          className={`mt-3 pl-3 pr-2.5 py-2 border-l-2 rounded-r text-xs text-zinc-800 italic ${cfg.quoteBorder}`}
        >
          “{item.source_quote}”
        </blockquote>
      )}

      {item.clarification_question && (
        <div className="mt-3 pt-2.5 border-t border-zinc-100 text-xs text-zinc-700">
          <span className="font-semibold text-zinc-900">Suggested question: </span>
          {item.clarification_question}
        </div>
      )}
    </div>
  );
}
