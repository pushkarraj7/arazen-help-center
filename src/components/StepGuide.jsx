import { useState } from "react";
import { Check } from "lucide-react";

export default function StepGuide({ steps: raw }) {
  const steps = raw.map((s) => (typeof s === "string" ? { title: s } : s));
  const [done, setDone] = useState([]);
  const toggle = (i) =>
    setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]));
  const cols = steps.length === 4 ? "" : "lg:grid-cols-3";

  return (
    <div className="mt-8">
      <div className="mb-4 flex items-center justify-between text-sm">
        <h2 className="font-semibold text-brand-gray">Follow these steps</h2>
        <span className="text-gray-500">
          {done.length} of {steps.length} done
        </span>
      </div>

      <ol className={`grid gap-4 sm:grid-cols-2 ${cols}`}>
        {steps.map((s, i) => {
          const isDone = done.includes(i);
          return (
            <li
              key={i}
              className="fade-up"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <button
                onClick={() => toggle(i)}
                aria-pressed={isDone}
                className={`group flex h-full w-full flex-col rounded-2xl border bg-white p-4 text-left transition-all duration-300 sm:p-5 sm:hover:-translate-y-1 hover:shadow-lg ${
                  isDone
                    ? "border-brand-purple"
                    : "border-gray-200 hover:border-brand-purple/40"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="text-2xl font-bold tabular-nums text-brand-purple">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`h-px flex-1 ${isDone ? "bg-brand-purple" : "bg-gray-200"}`}
                  />
                </span>

                <span className="mt-3 font-medium leading-relaxed text-brand-gray">
                  {s.title}
                </span>

                <span
                  className={`mt-auto flex items-center gap-2 pt-3 text-sm font-medium sm:pt-5 ${
                    isDone
                      ? "text-brand-purple"
                      : "text-gray-400 group-hover:text-brand-purple"
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-md border-2 ${
                      isDone
                        ? "border-brand-purple bg-brand-purple text-white"
                        : "border-gray-300 group-hover:border-brand-purple"
                    }`}
                  >
                    {isDone && (
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    )}
                  </span>
                  {isDone ? "Done" : "Mark as done"}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
