import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function EnergyStage({
  energyLog,
  currentActivity,
  currentEnergy,
  setCurrentActivity,
  setCurrentEnergy,
  addEnergyEntry,
  goNext,
  goBack,
}) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">What energizes you?</h2>
      <p className="text-slate-400 text-sm">
        Think about activities in work, school, or life. Do they leave you
        energized or drained?
      </p>
      <div className="space-y-3">
        <input
          type="text"
          placeholder="e.g., Solving puzzles, presenting to groups..."
          value={currentActivity}
          onChange={(e) => setCurrentActivity(e.target.value)}
          className="w-full bg-slate-800 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <div className="flex gap-2">
          <button
            onClick={() => setCurrentEnergy("energizes")}
            className={`flex-1 py-2 rounded-lg transition ${
              currentEnergy === "energizes"
                ? "bg-green-600"
                : "bg-slate-700 hover:bg-slate-600"
            }`}
          >
            ⚡ Energizes me
          </button>
          <button
            onClick={() => setCurrentEnergy("drains")}
            className={`flex-1 py-2 rounded-lg transition ${
              currentEnergy === "drains"
                ? "bg-red-600"
                : "bg-slate-700 hover:bg-slate-600"
            }`}
          >
            😴 Drains me
          </button>
        </div>
        <button
          onClick={addEnergyEntry}
          disabled={!currentActivity || !currentEnergy}
          className="w-full bg-purple-500 disabled:bg-slate-700 disabled:text-slate-500 py-2 rounded-lg"
        >
          Add Entry
        </button>
      </div>

      {energyLog.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm text-slate-400">
            Your entries ({energyLog.length}):
          </p>
          {energyLog.map((e, i) => (
            <div
              key={i}
              className={`px-3 py-2 rounded-lg text-sm ${
                e.energy === "energizes"
                  ? "bg-green-900/40 border border-green-700"
                  : "bg-red-900/40 border border-red-700"
              }`}
            >
              {e.activity}
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-3 pt-4">
        <button
          onClick={goBack}
          className="flex-1 bg-slate-700 py-3 rounded-lg flex items-center justify-center gap-2"
        >
          <ChevronLeft size={20} /> Back
        </button>
        <button
          onClick={goNext}
          disabled={energyLog.length < 3}
          className="flex-1 bg-purple-500 disabled:bg-slate-700 py-3 rounded-lg flex items-center justify-center gap-2"
        >
          Next <ChevronRight size={20} />
        </button>
      </div>
      <p className="text-xs text-slate-500 text-center">
        Add at least 3 entries to continue
      </p>
    </div>
  );
}
