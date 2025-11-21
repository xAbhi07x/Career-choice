import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function WantsStage({
  myWants,
  currentWant,
  wantSource,
  setCurrentWant,
  setWantSource,
  addWant,
  goNext,
  goBack,
}) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Whose dream is it?</h2>
      <p className="text-slate-400 text-sm">
        List things you want from your career. Be honest about whether each want
        is truly yours, or something others expect of you.
      </p>
      <div className="space-y-3">
        <input
          type="text"
          placeholder="e.g., High salary, creative freedom, prestige..."
          value={currentWant}
          onChange={(e) => setCurrentWant(e.target.value)}
          className="w-full bg-slate-800 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <div className="flex gap-2">
          <button
            onClick={() => setWantSource("self")}
            className={`flex-1 py-2 rounded-lg transition ${
              wantSource === "self"
                ? "bg-purple-600"
                : "bg-slate-700 hover:bg-slate-600"
            }`}
          >
            💜 I truly want this
          </button>
          <button
            onClick={() => setWantSource("others")}
            className={`flex-1 py-2 rounded-lg transition ${
              wantSource === "others"
                ? "bg-orange-600"
                : "bg-slate-700 hover:bg-slate-600"
            }`}
          >
            👥 Others expect this
          </button>
        </div>
        <button
          onClick={addWant}
          disabled={!currentWant || !wantSource}
          className="w-full bg-purple-500 disabled:bg-slate-700 disabled:text-slate-500 py-2 rounded-lg"
        >
          Add Want
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-sm text-purple-400 mb-2">My true wants:</p>
          {myWants.self.map((w, i) => (
            <div
              key={i}
              className="px-3 py-2 rounded-lg text-sm bg-purple-900/40 border border-purple-700 mb-2"
            >
              {w}
            </div>
          ))}
        </div>
        <div>
          <p className="text-sm text-orange-400 mb-2">Others' expectations:</p>
          {myWants.others.map((w, i) => (
            <div
              key={i}
              className="px-3 py-2 rounded-lg text-sm bg-orange-900/40 border border-orange-700 mb-2"
            >
              {w}
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <button
          onClick={goBack}
          className="flex-1 bg-slate-700 py-3 rounded-lg flex items-center justify-center gap-2"
        >
          <ChevronLeft size={20} /> Back
        </button>
        <button
          onClick={goNext}
          disabled={myWants.self.length < 2}
          className="flex-1 bg-purple-500 disabled:bg-slate-700 py-3 rounded-lg flex items-center justify-center gap-2"
        >
          Next <ChevronRight size={20} />
        </button>
      </div>
      <p className="text-xs text-slate-500 text-center">
        Add at least 2 true wants to continue
      </p>
    </div>
  );
}
