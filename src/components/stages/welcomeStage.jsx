import React from "react";
import { ChevronRight, Battery, Heart, Target, Users } from "lucide-react";

export default function WelcomeStage({ onBegin }) {
  return (
    <div className="text-center space-y-6">
      <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
        Career Clarity
      </h1>
      <p className="text-slate-300">
        Discover careers that align with who you really are—not who others
        expect you to be.
      </p>
      <div className="bg-slate-800/50 rounded-xl p-6 text-left space-y-4">
        <p className="text-sm text-slate-400">
          In the next few minutes, you'll:
        </p>
        <div className="space-y-2">
          <p className="flex items-center gap-2">
            <Battery size={16} className="text-purple-400" /> Identify what
            energizes vs drains you
          </p>
          <p className="flex items-center gap-2">
            <Heart size={16} className="text-pink-400" /> Separate your wants
            from others' expectations
          </p>
          <p className="flex items-center gap-2">
            <Target size={16} className="text-blue-400" /> Clarify your core
            values
          </p>
          <p className="flex items-center gap-2">
            <Users size={16} className="text-green-400" /> Get 5 careers to
            explore
          </p>
        </div>
      </div>
      <button
        onClick={onBegin}
        className="bg-purple-500 hover:bg-purple-600 px-8 py-3 rounded-full font-medium flex items-center gap-2 mx-auto"
      >
        Begin <ChevronRight size={20} />
      </button>
    </div>
  );
}
