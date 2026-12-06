// Explain availability (Practice #11), moved out of App.tsx unchanged in behaviour.
// The explanation is shown apart from the status line and labelled as generated, so it cannot
// be taken for the booking decision (F5). It only reads isAvailable and reasonCode.

import { useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import type { ReasonCode } from '../booking';
import { explainAvailability, failingMockAdapter, mockAdapter } from '../explain';
import type { ExplainResult } from '../explain';

export default function ExplainPanel({
  roomLabel,
  start,
  end,
  isAvailable,
  reasonCode,
}: {
  roomLabel: string;
  start: string;
  end: string;
  isAvailable: boolean;
  reasonCode: ReasonCode;
}) {
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [loading, setLoading] = useState(false);
  const [shown, setShown] = useState<{ key: string; result: ExplainResult } | null>(null);
  const latest = useRef(0);

  // The request this explanation belongs to. An explanation for another request is never shown.
  const key = JSON.stringify([roomLabel, start, end, isAvailable, reasonCode]);
  const result = shown && shown.key === key ? shown.result : null;

  async function onExplain() {
    const call = ++latest.current;
    setLoading(true);
    const r = await explainAvailability(
      { roomLabel, start, end, isAvailable, reasonCode },
      simulateFailure ? failingMockAdapter : mockAdapter,
    );
    if (call !== latest.current) return; // a newer click is in flight
    setShown({ key, result: r });
    setLoading(false);
  }

  return (
    <div className="mt-4 rounded-xl border border-slate-200 p-4">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onExplain}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60"
        >
          <Sparkles className="h-4 w-4" />
          {loading ? 'Explaining…' : 'Explain availability'}
        </button>
        <label className="inline-flex items-center gap-2 text-xs text-slate-600">
          <input
            type="checkbox"
            checked={simulateFailure}
            onChange={(e) => setSimulateFailure(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300"
          />
          Simulate API failure
        </label>
      </div>

      {result && !result.ok && (
        <p className="mt-3 text-sm text-amber-700">
          Cannot explain this request: {result.error}
        </p>
      )}
      {result && result.ok && (
        <div className="mt-3 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-3">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            {result.source === 'model'
              ? 'Generated explanation (mock), not a booking decision'
              : 'Fallback explanation (the generated one was unavailable), not a booking decision'}
          </p>
          <p className="mt-1 text-sm text-slate-700">{result.explanation}</p>
        </div>
      )}
    </div>
  );
}
