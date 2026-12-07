import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function ArticleList({ articles }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="divide-y divide-gray-100 rounded-2xl border border-gray-100">
      {articles.map((a, i) => (
        <div key={a.title}>
          <button
            onClick={() => setOpen(open === i ? -1 : i)}
            className="flex w-full items-center justify-between px-5 py-4 text-left font-medium text-brand-gray"
          >
            {a.title}
            <ChevronDown
              className={`h-5 w-5 text-brand-orange transition ${open === i ? "rotate-180" : ""}`}
            />
          </button>
          {open === i && (
            <p className="px-5 pb-5 text-sm leading-relaxed text-gray-500">{a.body}</p>
          )}
        </div>
      ))}
    </div>
  );
}