import { useState, useMemo } from 'react';
import { Sparkles, Battery, Heart, Target, Users } from 'lucide-react';
import { getCareerMatches } from '../utils/careerLogic';
import valueOptions from '../data/valueOptions';

export default function useCareerClarity() {
  const [stage, setStage] = useState(0);
  const [energyLog, setEnergyLog] = useState([]);
  const [currentActivity, setCurrentActivity] = useState('');
  const [currentEnergy, setCurrentEnergy] = useState(null);
  const [myWants, setMyWants] = useState({ self: [], others: [] });
  const [currentWant, setCurrentWant] = useState('');
  const [wantSource, setWantSource] = useState(null);
  const [values, setValues] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const stages = useMemo(() => [
    { title: 'Welcome', icon: Sparkles },
    { title: 'Energy Patterns', icon: Battery },
    { title: "Your Wants vs Others", icon: Heart },
    { title: 'Core Values', icon: Target },
    { title: 'Your Matches', icon: Users },
  ], []);

  const addEnergyEntry = () => {
    if (currentActivity && currentEnergy !== null) {
      setEnergyLog(prev => [...prev, { activity: currentActivity, energy: currentEnergy }]);
      setCurrentActivity('');
      setCurrentEnergy(null);
    }
  };

  const addWant = () => {
    if (currentWant && wantSource !== null) {
      if (wantSource === 'self') {
        setMyWants(prev => ({ ...prev, self: [...prev.self, currentWant] }));
      } else {
        setMyWants(prev => ({ ...prev, others: [...prev.others, currentWant] }));
      }
      setCurrentWant('');
      setWantSource(null);
    }
  };

  const toggleValue = (v) => {
    setValues(prev => (prev.includes(v) ? prev.filter(x => x !== v) : (prev.length < 5 ? [...prev, v] : prev)));
  };

  const matches = useMemo(() => (
    getCareerMatches({ energyLog, myWants, values })
  ), [energyLog, myWants, values]);

  const reset = () => {
    setStage(0);
    setEnergyLog([]);
    setMyWants({ self: [], others: [] });
    setValues([]);
    setShowResults(false);
    setCurrentActivity('');
    setCurrentEnergy(null);
    setCurrentWant('');
    setWantSource(null);
  };

  return {
    // state
    stage,
    setStage,
    stages,
    energyLog,
    currentActivity,
    currentEnergy,
    myWants,
    currentWant,
    wantSource,
    values,
    showResults,
    matches,

    // handlers
    setCurrentActivity,
    setCurrentEnergy,
    addEnergyEntry,
    setCurrentWant,
    setWantSource,
    addWant,
    toggleValue,
    setShowResults,
    reset,
  };
}
