import React from 'react';
import EnergyStage from './components/stages/energyStage';
import WantsStage from './components/stages/wantsStage';
import ValuesStage from './components/stages/valueStage';
import ResultsStage from './components/stages/resultStage';

import ProgressIndicator from './components/progressIndicator';
import WelcomeStage from './components/stages/welcomeStage';
import useCareerClarity from './hooks/useCareerClarity';


export default function CareerClarityApp() {
  const state = useCareerClarity();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-900 text-white p-4">
      <div className="max-w-lg mx-auto">
        <ProgressIndicator stage={state.stage} stages={state.stages} />

        {state.stage === 0 && (
          <WelcomeStage onBegin={() => state.setStage(1)} stages={state.stages} />
        )}

        {state.stage === 1 && (
          <EnergyStage
            {...state}
            goNext={() => state.setStage(2)}
            goBack={() => state.setStage(0)}
          />
        )}

        {state.stage === 2 && (
          <WantsStage
            {...state}
            goNext={() => state.setStage(3)}
            goBack={() => state.setStage(1)}
          />
        )}

        {state.stage === 3 && (
          <ValuesStage
            {...state}
            goNext={() => {
              state.setStage(4);
              state.setShowResults(true);
            }}
            goBack={() => state.setStage(2)}
          />
        )}

        {state.stage === 4 && state.showResults && (
          <ResultsStage
            {...state}
            restart={() => {
              state.reset();
            }}
          />
        )}
      </div>
    </div>
  );
}