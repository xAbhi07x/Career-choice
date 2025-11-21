import React from "react";

export default function ProgressIndicator({ stage, stages }) {
  return (
    <div className="flex justify-between mb-8 px-2">
      {stages.map((s, i) => (
        <div key={i} className="flex flex-col items-center">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
              i <= stage ? "bg-purple-500" : "bg-slate-700"
            }`}
          >
            <s.icon size={20} />
          </div>
          <span className="text-xs mt-1 text-slate-400">{s.title}</span>
        </div>
      ))}
    </div>
  );
}
