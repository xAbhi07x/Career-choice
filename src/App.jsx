import { useState } from 'react';
import { ChevronRight, ChevronLeft, Sparkles, Battery, Heart, Target, Users, CheckCircle } from 'lucide-react';

export default function CareerClarityApp() {
  const [stage, setStage] = useState(0);
  const [energyLog, setEnergyLog] = useState([]);
  const [currentActivity, setCurrentActivity] = useState('');
  const [currentEnergy, setCurrentEnergy] = useState(null);
  const [myWants, setMyWants] = useState({ self: [], others: [] });
  const [currentWant, setCurrentWant] = useState('');
  const [wantSource, setWantSource] = useState(null);
  const [values, setValues] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const valueOptions = [
    'Creativity', 'Stability', 'Independence', 'Helping others', 'Problem-solving',
    'Leadership', 'Learning new things', 'Work-life balance', 'Recognition',
    'Building things', 'Variety', 'Deep focus', 'Collaboration', 'Competition', 'Nature/outdoors'
  ];

  const addEnergyEntry = () => {
    if (currentActivity && currentEnergy !== null) {
      setEnergyLog([...energyLog, { activity: currentActivity, energy: currentEnergy }]);
      setCurrentActivity('');
      setCurrentEnergy(null);
    }
  };

  const addWant = () => {
    if (currentWant && wantSource !== null) {
      if (wantSource === 'self') {
        setMyWants({ ...myWants, self: [...myWants.self, currentWant] });
      } else {
        setMyWants({ ...myWants, others: [...myWants.others, currentWant] });
      }
      setCurrentWant('');
      setWantSource(null);
    }
  };

  const toggleValue = (v) => {
    if (values.includes(v)) {
      setValues(values.filter(x => x !== v));
    } else if (values.length < 5) {
      setValues([...values, v]);
    }
  };

  const getCareerMatches = () => {
    const energizers = energyLog.filter(e => e.energy === 'energizes').map(e => e.activity.toLowerCase());
    const drainers = energyLog.filter(e => e.energy === 'drains').map(e => e.activity.toLowerCase());
    const selfWants = myWants.self.map(w => w.toLowerCase());
    const vals = values.map(v => v.toLowerCase());

    const careers = [
      { name: 'UX Designer', tags: ['creativity', 'problem-solving', 'building things', 'collaboration'], desc: 'Design user experiences for digital products' },
      { name: 'Data Analyst', tags: ['problem-solving', 'learning new things', 'deep focus', 'stability'], desc: 'Find insights in data to guide decisions' },
      { name: 'Product Manager', tags: ['leadership', 'collaboration', 'problem-solving', 'variety'], desc: 'Guide product strategy and work across teams' },
      { name: 'Therapist/Counselor', tags: ['helping others', 'deep focus', 'independence', 'learning new things'], desc: 'Support people through mental health challenges' },
      { name: 'Software Developer', tags: ['building things', 'problem-solving', 'creativity', 'deep focus'], desc: 'Build applications and solve technical problems' },
      { name: 'Teacher/Educator', tags: ['helping others', 'creativity', 'variety', 'learning new things'], desc: 'Shape minds and share knowledge' },
      { name: 'Environmental Scientist', tags: ['nature/outdoors', 'problem-solving', 'learning new things', 'helping others'], desc: 'Study and protect natural systems' },
      { name: 'Entrepreneur', tags: ['independence', 'building things', 'creativity', 'competition', 'variety'], desc: 'Build your own business or venture' },
      { name: 'Writer/Content Creator', tags: ['creativity', 'independence', 'deep focus', 'building things'], desc: 'Create written or multimedia content' },
      { name: 'Nurse/Healthcare', tags: ['helping others', 'variety', 'collaboration', 'stability'], desc: 'Provide direct patient care and support' },
      { name: 'Management Consultant', tags: ['problem-solving', 'variety', 'competition', 'recognition', 'learning new things'], desc: 'Advise organizations on strategy' },
      { name: 'Nonprofit Program Manager', tags: ['helping others', 'leadership', 'collaboration', 'building things'], desc: 'Run programs that create social impact' },
    ];

    const scored = careers.map(c => {
      let score = 0;
      vals.forEach(v => { if (c.tags.includes(v)) score += 3; });
      selfWants.forEach(w => { 
        c.tags.forEach(t => { if (w.includes(t) || t.includes(w)) score += 2; });
      });
      return { ...c, score };
    });

    return scored.sort((a, b) => b.score - a.score).slice(0, 5);
  };

  const stages = [
    { title: 'Welcome', icon: Sparkles },
    { title: 'Energy Patterns', icon: Battery },
    { title: 'Your Wants vs Others', icon: Heart },
    { title: 'Core Values', icon: Target },
    { title: 'Your Matches', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-900 text-white p-4">
      <div className="max-w-lg mx-auto">
        {/* Progress */}
        <div className="flex justify-between mb-8 px-2">
          {stages.map((s, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${i <= stage ? 'bg-purple-500' : 'bg-slate-700'}`}>
                <s.icon size={20} />
              </div>
              <span className="text-xs mt-1 text-slate-400">{s.title}</span>
            </div>
          ))}
        </div>

        {/* Stage 0: Welcome */}
        {stage === 0 && (
          <div className="text-center space-y-6">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Career Clarity</h1>
            <p className="text-slate-300">Discover careers that align with who you really are—not who others expect you to be.</p>
            <div className="bg-slate-800/50 rounded-xl p-6 text-left space-y-4">
              <p className="text-sm text-slate-400">In the next few minutes, you'll:</p>
              <div className="space-y-2">
                <p className="flex items-center gap-2"><Battery size={16} className="text-purple-400" /> Identify what energizes vs drains you</p>
                <p className="flex items-center gap-2"><Heart size={16} className="text-pink-400" /> Separate your wants from others' expectations</p>
                <p className="flex items-center gap-2"><Target size={16} className="text-blue-400" /> Clarify your core values</p>
                <p className="flex items-center gap-2"><Users size={16} className="text-green-400" /> Get 5 careers to explore</p>
              </div>
            </div>
            <button onClick={() => setStage(1)} className="bg-purple-500 hover:bg-purple-600 px-8 py-3 rounded-full font-medium flex items-center gap-2 mx-auto">
              Begin <ChevronRight size={20} />
            </button>
          </div>
        )}

        {/* Stage 1: Energy */}
        {stage === 1 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">What energizes you?</h2>
            <p className="text-slate-400 text-sm">Think about activities in work, school, or life. Do they leave you energized or drained?</p>
            
            <div className="space-y-3">
              <input
                type="text"
                placeholder="e.g., Solving puzzles, presenting to groups..."
                value={currentActivity}
                onChange={(e) => setCurrentActivity(e.target.value)}
                className="w-full bg-slate-800 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <div className="flex gap-2">
                <button onClick={() => setCurrentEnergy('energizes')} className={`flex-1 py-2 rounded-lg transition ${currentEnergy === 'energizes' ? 'bg-green-600' : 'bg-slate-700 hover:bg-slate-600'}`}>
                  ⚡ Energizes me
                </button>
                <button onClick={() => setCurrentEnergy('drains')} className={`flex-1 py-2 rounded-lg transition ${currentEnergy === 'drains' ? 'bg-red-600' : 'bg-slate-700 hover:bg-slate-600'}`}>
                  😴 Drains me
                </button>
              </div>
              <button onClick={addEnergyEntry} disabled={!currentActivity || !currentEnergy} className="w-full bg-purple-500 disabled:bg-slate-700 disabled:text-slate-500 py-2 rounded-lg">
                Add Entry
              </button>
            </div>

            {energyLog.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm text-slate-400">Your entries ({energyLog.length}):</p>
                {energyLog.map((e, i) => (
                  <div key={i} className={`px-3 py-2 rounded-lg text-sm ${e.energy === 'energizes' ? 'bg-green-900/40 border border-green-700' : 'bg-red-900/40 border border-red-700'}`}>
                    {e.activity}
                  </div>
                ))}
              </div>
            )}

            <div className="flex gap-3 pt-4">
              <button onClick={() => setStage(0)} className="flex-1 bg-slate-700 py-3 rounded-lg flex items-center justify-center gap-2">
                <ChevronLeft size={20} /> Back
              </button>
              <button onClick={() => setStage(2)} disabled={energyLog.length < 3} className="flex-1 bg-purple-500 disabled:bg-slate-700 py-3 rounded-lg flex items-center justify-center gap-2">
                Next <ChevronRight size={20} />
              </button>
            </div>
            <p className="text-xs text-slate-500 text-center">Add at least 3 entries to continue</p>
          </div>
        )}

        {/* Stage 2: Wants */}
        {stage === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Whose dream is it?</h2>
            <p className="text-slate-400 text-sm">List things you want from your career. Be honest about whether each want is truly yours, or something others expect of you.</p>
            
            <div className="space-y-3">
              <input
                type="text"
                placeholder="e.g., High salary, creative freedom, prestige..."
                value={currentWant}
                onChange={(e) => setCurrentWant(e.target.value)}
                className="w-full bg-slate-800 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <div className="flex gap-2">
                <button onClick={() => setWantSource('self')} className={`flex-1 py-2 rounded-lg transition ${wantSource === 'self' ? 'bg-purple-600' : 'bg-slate-700 hover:bg-slate-600'}`}>
                  💜 I truly want this
                </button>
                <button onClick={() => setWantSource('others')} className={`flex-1 py-2 rounded-lg transition ${wantSource === 'others' ? 'bg-orange-600' : 'bg-slate-700 hover:bg-slate-600'}`}>
                  👥 Others expect this
                </button>
              </div>
              <button onClick={addWant} disabled={!currentWant || !wantSource} className="w-full bg-purple-500 disabled:bg-slate-700 disabled:text-slate-500 py-2 rounded-lg">
                Add Want
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-purple-400 mb-2">My true wants:</p>
                {myWants.self.map((w, i) => (
                  <div key={i} className="px-3 py-2 rounded-lg text-sm bg-purple-900/40 border border-purple-700 mb-2">{w}</div>
                ))}
              </div>
              <div>
                <p className="text-sm text-orange-400 mb-2">Others' expectations:</p>
                {myWants.others.map((w, i) => (
                  <div key={i} className="px-3 py-2 rounded-lg text-sm bg-orange-900/40 border border-orange-700 mb-2">{w}</div>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button onClick={() => setStage(1)} className="flex-1 bg-slate-700 py-3 rounded-lg flex items-center justify-center gap-2">
                <ChevronLeft size={20} /> Back
              </button>
              <button onClick={() => setStage(3)} disabled={myWants.self.length < 2} className="flex-1 bg-purple-500 disabled:bg-slate-700 py-3 rounded-lg flex items-center justify-center gap-2">
                Next <ChevronRight size={20} />
              </button>
            </div>
            <p className="text-xs text-slate-500 text-center">Add at least 2 true wants to continue</p>
          </div>
        )}

        {/* Stage 3: Values */}
        {stage === 3 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Your core values</h2>
            <p className="text-slate-400 text-sm">Select up to 5 values that matter most to you in work.</p>
            
            <div className="flex flex-wrap gap-2">
              {valueOptions.map((v) => (
                <button
                  key={v}
                  onClick={() => toggleValue(v)}
                  className={`px-3 py-2 rounded-full text-sm transition ${values.includes(v) ? 'bg-purple-500' : 'bg-slate-700 hover:bg-slate-600'}`}
                >
                  {values.includes(v) && <CheckCircle size={14} className="inline mr-1" />}
                  {v}
                </button>
              ))}
            </div>

            <p className="text-sm text-slate-400">Selected: {values.length}/5</p>

            <div className="flex gap-3 pt-4">
              <button onClick={() => setStage(2)} className="flex-1 bg-slate-700 py-3 rounded-lg flex items-center justify-center gap-2">
                <ChevronLeft size={20} /> Back
              </button>
              <button onClick={() => { setStage(4); setShowResults(true); }} disabled={values.length < 3} className="flex-1 bg-purple-500 disabled:bg-slate-700 py-3 rounded-lg flex items-center justify-center gap-2">
                See Results <ChevronRight size={20} />
              </button>
            </div>
            <p className="text-xs text-slate-500 text-center">Select at least 3 values to continue</p>
          </div>
        )}

        {/* Stage 4: Results */}
        {stage === 4 && showResults && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Careers to explore</h2>
            <p className="text-slate-400 text-sm">Based on your energy patterns, true wants, and values, here are careers worth exploring through conversations:</p>
            
            <div className="space-y-3">
              {getCareerMatches().map((c, i) => (
                <div key={i} className="bg-slate-800/70 rounded-xl p-4 border border-slate-700">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center font-bold">{i + 1}</div>
                    <div>
                      <h3 className="font-semibold">{c.name}</h3>
                      <p className="text-sm text-slate-400">{c.desc}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {c.tags.slice(0, 4).map((t, j) => (
                      <span key={j} className={`text-xs px-2 py-1 rounded-full ${values.map(v => v.toLowerCase()).includes(t) ? 'bg-purple-600' : 'bg-slate-700'}`}>{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-slate-800/50 rounded-xl p-4 border border-purple-500/30">
              <h3 className="font-semibold text-purple-400 mb-2">Next step</h3>
              <p className="text-sm text-slate-300">Find 2-3 people in each of these fields and ask them: "What does a typical day look like?" and "What would you wish you knew before starting?"</p>
            </div>

            <button onClick={() => { setStage(0); setEnergyLog([]); setMyWants({ self: [], others: [] }); setValues([]); setShowResults(false); }} className="w-full bg-slate-700 py-3 rounded-lg">
              Start Over
            </button>
          </div>
        )}
      </div>
    </div>
  );
}