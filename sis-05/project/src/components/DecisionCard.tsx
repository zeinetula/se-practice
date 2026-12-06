// Shows one AvailabilityResult: Available / Unavailable, the reasonCode and the message.
// Display only: it receives the result and never computes or changes it.

import { CheckCircle2, XCircle } from 'lucide-react';
import type { AvailabilityResult } from '../contract/availability';

export default function DecisionCard({ result }: { result: AvailabilityResult }) {
  const ok = result.isAvailable;
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex items-start gap-3 rounded-xl border p-4 ${
        ok ? 'border-emerald-200 bg-emerald-50' : 'border-red-200 bg-red-50'
      }`}
    >
      <div
        className={`mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full text-white ${
          ok ? 'bg-emerald-600' : 'bg-red-600'
        }`}
      >
        {ok ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
      </div>
      <div className="min-w-0 text-sm">
        <p className={`font-semibold ${ok ? 'text-emerald-800' : 'text-red-800'}`}>
          {ok ? 'Available' : 'Unavailable'}
        </p>
        <p className={`break-words ${ok ? 'text-emerald-700' : 'text-red-700'}`}>
          {result.message}
        </p>
        <dl className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-slate-600">
          <div>
            <dt className="inline">isAvailable: </dt>
            <dd className="inline" data-testid="isAvailable">
              {String(result.isAvailable)}
            </dd>
          </div>
          <div>
            <dt className="inline">reasonCode: </dt>
            <dd className="inline" data-testid="reasonCode">
              {result.reasonCode}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
