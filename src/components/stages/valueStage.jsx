import React from "react";
import { ChevronLeft, ChevronRight, CheckCircle } from "lucide-react";
import valueOptions from "../../data/valueOptions";

export default function ValuesStage({ values, toggleValue, goNext, goBack }) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Your core values</h2>
      <p className="text-slate-400 text-sm">
        Select up to 5 values that matter most to you in work.
      </p>
      <div className="flex flex-wrap gap-2">
        {valueOptions.map((v) => (
          <button
            key={v}
            onClick={() => toggleValue(v)}
            className={`px-3 py-2 rounded-full text-sm transition ${
              values.includes(v)
                ? "bg-purple-500"
                : "bg-slate-700 hover:bg-slate-600"
            }`}
          >
            {values.includes(v) && (
              <CheckCircle size={14} className="inline mr-1" />
            )}
            {v}
          </button>
        ))}
      </div>

      <p className="text-sm text-slate-400">Selected: {values.length}/5</p>

      <div className="flex gap-3 pt-4">
        <button
          onClick={goBack}
          className="flex-1 bg-slate-700 py-3 rounded-lg flex items-center justify-center gap-2"
        >
          <ChevronLeft size={20} /> Back
        </button>
        <button
          onClick={goNext}
          disabled={values.length < 3}
          className="flex-1 bg-purple-500 disabled:bg-slate-700 py-3 rounded-lg flex items-center justify-center gap-2"
        >
          See Results <ChevronRight size={20} />
        </button>
      </div>
      <p className="text-xs text-slate-500 text-center">
        Select at least 3 values to continue
      </p>
    </div>
  );
}
