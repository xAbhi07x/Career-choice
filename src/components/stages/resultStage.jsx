import React from "react";

export default function ResultsStage({ matches, values, restart }) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Careers to explore</h2>
      <p className="text-slate-400 text-sm">
        Based on your energy patterns, true wants, and values, here are careers
        worth exploring through conversations:
      </p>
      <div className="space-y-3">
        {matches.map((c, i) => (
          <div
            key={i}
            className="bg-slate-800/70 rounded-xl p-4 border border-slate-700"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center font-bold">
                {i + 1}
              </div>
              <div>
                <h3 className="font-semibold">{c.name}</h3>
                <p className="text-sm text-slate-400">{c.desc}</p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-1">
              {c.tags.slice(0, 4).map((t, j) => (
                <span
                  key={j}
                  className={`text-xs px-2 py-1 rounded-full ${
                    values.map((v) => v.toLowerCase()).includes(t)
                      ? "bg-purple-600"
                      : "bg-slate-700"
                  }`}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-800/50 rounded-xl p-4 border border-purple-500/30">
        <h3 className="font-semibold text-purple-400 mb-2">Next step</h3>
        <p className="text-sm text-slate-300">
          Find 2-3 people in each of these fields and ask them: "What does a
          typical day look like?" and "What would you wish you knew before
          starting?"
        </p>
      </div>

      <button onClick={restart} className="w-full bg-slate-700 py-3 rounded-lg">
        Start Over
      </button>
    </div>
  );
}
