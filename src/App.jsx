import React, { useState, useEffect } from 'react';
import { Flame, Check, X, TrendingUp, Calendar, Activity, Target, AlertCircle, ChevronRight, ChevronLeft, RotateCcw, Trophy } from 'lucide-react';

const STORAGE_KEY = 'hybrid_tracker_data';

const PROGRAM = {
  weeks: 8,
  phases: [
    { name: "Phase 1 — Settle", weeks: [1, 2] },
    { name: "Phase 2 — Reload", weeks: [3, 4, 5, 6] },
    { name: "Phase 3 — Return", weeks: [7, 8] }
  ]
};

const REHAB = [
  { name: "Side-lying External Rotation", detail: "3×6-8, 5s hold each rep" },
  { name: "Banded Seated Row", detail: "3×6, 5s hold each rep" },
  { name: "Single-Arm Banded Pulldown", detail: "3×8/arm, alternating" }
];

const WORKOUTS = {
  1: {
    Mon: { title: "Lower Body Strength", phase: 1, exercises: [
      { name: "Goblet Squat (warm-up)", sets: "2×10", note: "Light DB" },
      { name: "Back Squat", sets: "4×6", note: "RPE 7" },
      { name: "Romanian Deadlift", sets: "3×8", note: "Hinge focus" },
      { name: "Leg Press", sets: "3×10", note: "Neutral feet" },
      { name: "Leg Curl", sets: "3×12", note: "3s eccentric" },
      { name: "Hanging Knee Raise", sets: "3×10", note: "Sub if shoulder hurts" }
    ]},
    Tue: { title: "Upper — Isometric & Stability", phase: 1, exercises: [
      { name: "Daily rehab block", sets: "Full", note: "Warm-up" },
      { name: "Wall Push-Up Hold", sets: "3×30s", note: "Isometric, hands wide" },
      { name: "Banded Pull-Apart", sets: "3×15", note: "Slow squeeze" },
      { name: "Prone Y-T-W", sets: "2×8 each", note: "1-3kg or none" },
      { name: "DB Shrug", sets: "3×12", note: "Build traps" },
      { name: "Bicep Curl (neutral)", sets: "3×12", note: "Palms facing in" },
      { name: "Plank", sets: "3×30-45s", note: "" }
    ]},
    Thu: { title: "Lower Hybrid", phase: 1, exercises: [
      { name: "Trap Bar Deadlift", sets: "4×5", note: "Neutral grip" },
      { name: "Bulgarian Split Squat", sets: "3×8/leg", note: "Light DBs" },
      { name: "Hip Thrust", sets: "3×10", note: "1s pause" },
      { name: "Goblet Squat", sets: "3×12", note: "" },
      { name: "Conditioning (8 min)", sets: "5 rds", note: "250m row + 10 KB swings + 10 air squats" }
    ]},
    Sat: { title: "Upper — Stability & Core", phase: 1, exercises: [
      { name: "Daily rehab block", sets: "Full", note: "" },
      { name: "Incline Push-Up (wide)", sets: "3×8-10", note: "Stop if any pain" },
      { name: "Chest-Supported Row (light)", sets: "3×10", note: "Neutral, slow" },
      { name: "DB Lateral Raise", sets: "3×12", note: "1-3kg ONLY" },
      { name: "Banded Face Pull", sets: "3×15", note: "External rotation" },
      { name: "Dead Bug", sets: "3×8/side", note: "" },
      { name: "Side Plank", sets: "2×20-30s/side", note: "" }
    ]}
  },
  3: {
    Mon: { title: "Lower Body Strength", phase: 2, exercises: [
      { name: "Back Squat", sets: "4×5", note: "+2.5-5kg from P1" },
      { name: "Romanian Deadlift", sets: "3×8", note: "" },
      { name: "Walking Lunges", sets: "3×10/leg", note: "" },
      { name: "Leg Curl", sets: "3×12", note: "" },
      { name: "Standing Calf Raise", sets: "3×12", note: "" },
      { name: "Hanging Knee Raise", sets: "3×10-15", note: "Try 20s dead hang at end" }
    ]},
    Tue: { title: "Upper Push & Pull", phase: 2, exercises: [
      { name: "Daily rehab block", sets: "Full", note: "Always first" },
      { name: "DB Floor Press (neutral)", sets: "4×8", note: "Tempo 3-1-1" },
      { name: "Chest-Supported DB Row", sets: "4×10", note: "Slow eccentric" },
      { name: "Landmine Press (single)", sets: "3×8/arm", note: "Elbows wide" },
      { name: "Cable Row (close, neutral)", sets: "3×12", note: "" },
      { name: "Banded Ext Rotation (heavy)", sets: "3×12", note: "Progress band" },
      { name: "Face Pull", sets: "3×15", note: "Pull to forehead" }
    ]},
    Thu: { title: "Lower Hybrid", phase: 2, exercises: [
      { name: "Trap Bar Deadlift", sets: "4×5", note: "Add load weekly" },
      { name: "Bulgarian Split Squat", sets: "3×8/leg", note: "" },
      { name: "Hip Thrust", sets: "3×10", note: "" },
      { name: "Goblet Squat", sets: "3×12", note: "" },
      { name: "Conditioning (10 min)", sets: "5 rds", note: "300m row + 10 KB swings + 10 step-ups" }
    ]},
    Sat: { title: "Upper Hybrid", phase: 2, exercises: [
      { name: "Daily rehab block", sets: "Full", note: "" },
      { name: "Incline DB Press (neutral)", sets: "4×8", note: "Tempo 3-1-1, RPE 7" },
      { name: "One-Arm DB Row", sets: "4×8/arm", note: "Slow eccentric" },
      { name: "Half-Kneeling Landmine Press", sets: "3×10/arm", note: "" },
      { name: "Lat Pulldown (neutral)", sets: "3×10", note: "Building pull-up strength" },
      { name: "DB Lateral Raise", sets: "3×12", note: "Stop before pinch" },
      { name: "Conditioning (6-8 min)", sets: "4 rds", note: "12 cal bike + 30s plank + 10 goblet squats" }
    ]}
  },
  7: {
    Mon: { title: "Lower Body Strength", phase: 3, exercises: [
      { name: "Back Squat", sets: "4×5", note: "Push for PR. RPE 8" },
      { name: "Romanian Deadlift", sets: "3×6", note: "Heavier" },
      { name: "Walking Lunges", sets: "3×10/leg", note: "" },
      { name: "Leg Curl", sets: "3×10", note: "" },
      { name: "Standing Calf Raise", sets: "3×12", note: "" },
      { name: "Knee Raise + Dead Hang", sets: "3×10 + 20s", note: "Build hang capacity" }
    ]},
    Tue: { title: "Upper Push & Pull", phase: 3, exercises: [
      { name: "Daily rehab block", sets: "Full", note: "Heavier band" },
      { name: "Bench Press (elbows wide)", sets: "4×6", note: "Tempo 2-1-1, RPE 7" },
      { name: "Pull-Up Negatives", sets: "4×3-5", note: "4-5s lower" },
      { name: "DB Shoulder Press (neutral)", sets: "3×8", note: "Tempo 2-1-1" },
      { name: "Chest-Supported Row", sets: "3×10", note: "" },
      { name: "DB Lateral Raise", sets: "3×12-15", note: "" },
      { name: "Banded Ext Rotation (heavy)", sets: "3×12", note: "Final progression" }
    ]},
    Thu: { title: "Lower Hybrid", phase: 3, exercises: [
      { name: "Trap Bar Deadlift", sets: "4×5", note: "Top-end load. RPE 8" },
      { name: "Bulgarian Split Squat", sets: "3×8/leg", note: "" },
      { name: "Hip Thrust", sets: "3×8", note: "Heavier" },
      { name: "Goblet Squat", sets: "3×10", note: "" },
      { name: "Conditioning (10 min)", sets: "5 rds", note: "300m row + 10 swings + 10 burpees" }
    ]},
    Sat: { title: "Upper Hybrid", phase: 3, exercises: [
      { name: "Daily rehab block", sets: "Full", note: "" },
      { name: "Incline DB Press", sets: "4×8", note: "Standard grip if pain-free" },
      { name: "Assisted Pull-Up / Pulldown", sets: "4×6-8", note: "Try band-assisted" },
      { name: "DB Arnold Press", sets: "3×10", note: "Or neutral if rotation hurts" },
      { name: "Cable Row", sets: "3×12", note: "" },
      { name: "EZ-Curl + Tricep Pushdown", sets: "3×12 each", note: "Superset" },
      { name: "Conditioning (8 min)", sets: "4 rds", note: "12 cal bike + 12 goblet squats + 15 pull-aparts" }
    ]}
  }
};

const RUNNING = {
  1: null, 2: null,
  3: { sessions: 1, duration: "20 min", note: "Easy walk-jog. Conversational pace." },
  4: { sessions: 1, duration: "25 min", note: "Zone 2. Should be able to talk in full sentences." },
  5: { sessions: 2, duration: "20-25 min", note: "Two easy runs this week." },
  6: { sessions: 2, duration: "25-30 min", note: "Build to 30 min on one." },
  7: { sessions: 2, duration: "30 min", note: "Both easy. No intervals." },
  8: { sessions: 2, duration: "30-40 min", note: "One can stretch to 40 min if feeling good." }
};

const getWorkoutForWeek = (week, day) => {
  if (week >= 7) return WORKOUTS[7][day];
  if (week >= 3) return WORKOUTS[3][day];
  return WORKOUTS[1][day];
};

const getPhase = (week) => {
  if (week <= 2) return PROGRAM.phases[0];
  if (week <= 6) return PROGRAM.phases[1];
  return PROGRAM.phases[2];
};

// localStorage helpers
const loadData = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Load failed', e);
  }
  return { startDate: null, sessions: {}, rehab: {}, running: {}, checkIns: {} };
};

const saveData = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Save failed', e);
  }
};

export default function App() {
  const [data, setData] = useState(loadData());
  const [view, setView] = useState('dashboard');
  const [selectedWeek, setSelectedWeek] = useState(1);
  const [selectedDay, setSelectedDay] = useState(null);
  const [showCheckIn, setShowCheckIn] = useState(false);

  const save = (newData) => {
    setData(newData);
    saveData(newData);
  };

  const startProgram = () => {
    save({ ...data, startDate: new Date().toISOString() });
  };

  const reset = () => {
    if (!window.confirm('Reset all data? This cannot be undone.')) return;
    save({ startDate: null, sessions: {}, rehab: {}, running: {}, checkIns: {} });
  };

  const today = () => new Date().toISOString().split('T')[0];

  const getCurrentWeek = () => {
    if (!data.startDate) return 1;
    const start = new Date(data.startDate);
    const now = new Date();
    const diff = Math.floor((now - start) / (7 * 24 * 60 * 60 * 1000));
    return Math.min(Math.max(1, diff + 1), 8);
  };

  const currentWeek = getCurrentWeek();

  const calcRehabStreak = () => {
    let streak = 0;
    let current = new Date();
    for (let i = 0; i < 60; i++) {
      const dateStr = current.toISOString().split('T')[0];
      if (data.rehab[dateStr]) {
        streak++;
        current.setDate(current.getDate() - 1);
      } else {
        if (i === 0) {
          current.setDate(current.getDate() - 1);
          continue;
        }
        break;
      }
    }
    return streak;
  };

  const totalSessions = 8 * 4;
  const completedSessions = Object.values(data.sessions).filter(s => s?.completed).length;
  const completionPct = Math.round((completedSessions / totalSessions) * 100);
  const rehabStreak = calcRehabStreak();
  const totalRehabDays = Object.values(data.rehab).filter(Boolean).length;

  const toggleRehab = (date) => {
    const newRehab = { ...data.rehab };
    if (newRehab[date]) delete newRehab[date];
    else newRehab[date] = true;
    save({ ...data, rehab: newRehab });
  };

  const completeSession = (week, day, session) => {
    const key = `w${week}-${day}`;
    save({
      ...data,
      sessions: { ...data.sessions, [key]: { ...session, completed: true, date: today() } }
    });
  };

  const toggleRunning = (week, idx) => {
    const key = `w${week}-${idx}`;
    const newRunning = { ...data.running };
    if (newRunning[key]?.completed) delete newRunning[key];
    else newRunning[key] = { completed: true, date: today() };
    save({ ...data, running: newRunning });
  };

  const submitCheckIn = (weekData) => {
    save({
      ...data,
      checkIns: { ...data.checkIns, [currentWeek]: { ...weekData, date: today() } }
    });
    setShowCheckIn(false);
  };

  const painData = Object.entries(data.sessions)
    .filter(([k, v]) => v?.pain !== undefined && v?.pain !== null)
    .map(([k, v]) => ({ key: k, pain: v.pain, date: v.date }))
    .slice(-14);

  // Welcome screen
  if (!data.startDate) {
    return (
      <div className="min-h-screen bg-stone-950 text-stone-100 flex items-center justify-center p-6">
        <div className="max-w-md w-full">
          <div className="text-xs tracking-[0.3em] text-amber-500 mb-3">8-WEEK PROGRAM</div>
          <h1 className="text-5xl font-black mb-6 leading-none">
            Hybrid<br/>
            <span className="text-amber-500">Tracker.</span>
          </h1>
          <p className="text-stone-400 mb-8 leading-relaxed">
            Lean & athletic build, designed around your rotator cuff rehab. Daily rehab, 4 sessions/week, Zone 2 running from Week 3.
          </p>
          <div className="space-y-3 mb-8 text-sm">
            {['Streak tracking + completion %', 'RPE & shoulder pain logging', 'Weekly check-ins for Julia reviews'].map((t, i) => (
              <div key={i} className="flex items-start gap-3 text-stone-300">
                <div className="w-1 h-1 rounded-full bg-amber-500 mt-2"></div>
                <div>{t}</div>
              </div>
            ))}
          </div>
          <button
            onClick={startProgram}
            className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-4 transition-colors tracking-wide"
          >
            START WEEK 1 →
          </button>
        </div>
      </div>
    );
  }

  // Day detail view
  if (view === 'day' && selectedDay) {
    const workout = getWorkoutForWeek(selectedWeek, selectedDay);
    const sessionKey = `w${selectedWeek}-${selectedDay}`;
    const session = data.sessions[sessionKey] || {};
    return (
      <DayView
        workout={workout}
        week={selectedWeek}
        day={selectedDay}
        session={session}
        onBack={() => setView('dashboard')}
        onSave={(s) => completeSession(selectedWeek, selectedDay, s)}
      />
    );
  }

  if (view === 'week') {
    return (
      <WeekView
        week={selectedWeek}
        data={data}
        onBack={() => setView('dashboard')}
        onSelectDay={(day) => { setSelectedDay(day); setView('day'); }}
        onToggleRunning={toggleRunning}
        onWeekChange={setSelectedWeek}
      />
    );
  }

  const phase = getPhase(currentWeek);

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      <div className="max-w-2xl mx-auto p-5 pb-24">
        <div className="flex items-baseline justify-between mb-6 pt-2">
          <div>
            <div className="text-xs tracking-[0.3em] text-stone-500 mb-1">WEEK {currentWeek} OF 8</div>
            <h1 className="text-3xl font-black tracking-tight">{phase.name}</h1>
          </div>
          <button
            onClick={reset}
            className="text-stone-600 hover:text-stone-400 transition-colors"
            aria-label="Reset"
          >
            <RotateCcw size={16} />
          </button>
        </div>

        <div className="mb-8">
          <div className="flex justify-between text-xs text-stone-500 mb-2">
            <span>OVERALL PROGRESS</span>
            <span>{completionPct}%</span>
          </div>
          <div className="h-1 bg-stone-900 overflow-hidden">
            <div className="h-full bg-amber-500 transition-all duration-700" style={{ width: `${completionPct}%` }} />
          </div>
          <div className="flex gap-1 mt-3">
            {[1,2,3,4,5,6,7,8].map(w => {
              const isCurrent = w === currentWeek;
              const isPast = w < currentWeek;
              return (
                <button
                  key={w}
                  onClick={() => { setSelectedWeek(w); setView('week'); }}
                  className={`flex-1 h-8 text-xs font-bold transition-all ${
                    isCurrent ? 'bg-amber-500 text-stone-950' :
                    isPast ? 'bg-stone-800 text-stone-400' :
                    'bg-stone-900 text-stone-600'
                  } hover:opacity-80`}
                >
                  {w}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-gradient-to-br from-orange-500/10 to-amber-500/5 border border-amber-500/20 p-5">
            <div className="flex items-center gap-2 mb-2">
              <Flame size={16} className="text-amber-500" />
              <div className="text-xs text-stone-400 tracking-wider">REHAB STREAK</div>
            </div>
            <div className="text-4xl font-black">{rehabStreak}</div>
            <div className="text-xs text-stone-500 mt-1">{totalRehabDays} total days</div>
          </div>
          <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/5 border border-emerald-500/20 p-5">
            <div className="flex items-center gap-2 mb-2">
              <Check size={16} className="text-emerald-500" />
              <div className="text-xs text-stone-400 tracking-wider">SESSIONS</div>
            </div>
            <div className="text-4xl font-black">{completedSessions}<span className="text-stone-600 text-2xl">/{totalSessions}</span></div>
            <div className="text-xs text-stone-500 mt-1">{completionPct}% complete</div>
          </div>
        </div>

        <div className="bg-stone-900 border border-stone-800 mb-6">
          <div className="p-5 border-b border-stone-800">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs tracking-wider text-amber-500 mb-1">DAILY · NON-NEGOTIABLE</div>
                <h3 className="text-lg font-bold">Rehab Block</h3>
              </div>
              <button
                onClick={() => toggleRehab(today())}
                className={`w-12 h-12 flex items-center justify-center transition-all ${
                  data.rehab[today()]
                    ? 'bg-amber-500 text-stone-950'
                    : 'border-2 border-stone-700 text-stone-700 hover:border-amber-500/50'
                }`}
              >
                <Check size={24} strokeWidth={3} />
              </button>
            </div>
          </div>
          <div className="p-5 space-y-3">
            {REHAB.map((ex, i) => (
              <div key={i} className="flex justify-between items-baseline text-sm">
                <span className="text-stone-300">{ex.name}</span>
                <span className="text-stone-500 text-xs">{ex.detail}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs tracking-[0.3em] text-stone-500">THIS WEEK</h3>
            <button
              onClick={() => { setSelectedWeek(currentWeek); setView('week'); }}
              className="text-xs text-amber-500 hover:text-amber-400 flex items-center gap-1"
            >
              VIEW ALL <ChevronRight size={14} />
            </button>
          </div>
          <div className="space-y-2">
            {['Mon', 'Tue', 'Thu', 'Sat'].map(day => {
              const w = getWorkoutForWeek(currentWeek, day);
              const key = `w${currentWeek}-${day}`;
              const done = data.sessions[key]?.completed;
              return (
                <button
                  key={day}
                  onClick={() => { setSelectedWeek(currentWeek); setSelectedDay(day); setView('day'); }}
                  className={`w-full p-4 border text-left transition-all flex items-center justify-between ${
                    done ? 'bg-emerald-500/5 border-emerald-500/30' : 'bg-stone-900 border-stone-800 hover:border-stone-700'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 flex items-center justify-center text-xs font-bold ${
                      done ? 'bg-emerald-500 text-stone-950' : 'bg-stone-800 text-stone-400'
                    }`}>
                      {done ? <Check size={18} strokeWidth={3} /> : day.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-semibold">{w.title}</div>
                      <div className="text-xs text-stone-500">{w.exercises.length} exercises</div>
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-stone-600" />
                </button>
              );
            })}
          </div>
        </div>

        {RUNNING[currentWeek] && (
          <div className="mb-6">
            <h3 className="text-xs tracking-[0.3em] text-stone-500 mb-3">ZONE 2 RUNNING</h3>
            <div className="bg-stone-900 border border-stone-800 p-5">
              <div className="text-sm text-stone-400 mb-3">{RUNNING[currentWeek].note}</div>
              <div className="text-xs text-stone-500 mb-4">Target: {RUNNING[currentWeek].duration}</div>
              <div className="flex gap-2">
                {[...Array(RUNNING[currentWeek].sessions)].map((_, i) => {
                  const done = data.running[`w${currentWeek}-${i}`]?.completed;
                  return (
                    <button
                      key={i}
                      onClick={() => toggleRunning(currentWeek, i)}
                      className={`flex-1 py-3 text-xs font-bold tracking-wider transition-all ${
                        done ? 'bg-amber-500 text-stone-950' : 'border border-stone-700 text-stone-500 hover:border-amber-500/50'
                      }`}
                    >
                      {done ? '✓ DONE' : `RUN ${i + 1}`}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {painData.length >= 3 && (
          <div className="mb-6">
            <h3 className="text-xs tracking-[0.3em] text-stone-500 mb-3">SHOULDER PAIN TREND</h3>
            <div className="bg-stone-900 border border-stone-800 p-5">
              <div className="flex items-end gap-1 h-24">
                {painData.map((d, i) => (
                  <div key={i} className="flex-1 flex flex-col justify-end">
                    <div
                      className={`w-full transition-all ${
                        d.pain <= 2 ? 'bg-emerald-500' : d.pain <= 4 ? 'bg-amber-500' : 'bg-red-500'
                      }`}
                      style={{ height: `${(d.pain / 10) * 100}%`, minHeight: '4px' }}
                    />
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-xs text-stone-600 mt-2">
                <span>OLDER</span>
                <span>RECENT</span>
              </div>
            </div>
          </div>
        )}

        {!data.checkIns[currentWeek] && completedSessions > 0 && (
          <button
            onClick={() => setShowCheckIn(true)}
            className="w-full bg-stone-900 border border-amber-500/30 p-5 text-left hover:bg-stone-800 transition-colors"
          >
            <div className="flex items-center gap-3 mb-2">
              <Target size={16} className="text-amber-500" />
              <div className="text-xs tracking-wider text-amber-500">WEEKLY CHECK-IN</div>
            </div>
            <div className="font-bold mb-1">How was Week {currentWeek}?</div>
            <div className="text-xs text-stone-500">2 minutes — bring this to your Julia review</div>
          </button>
        )}
      </div>

      {showCheckIn && (
        <CheckInModal week={currentWeek} onClose={() => setShowCheckIn(false)} onSubmit={submitCheckIn} />
      )}
    </div>
  );
}

const DayView = ({ workout, week, day, session, onBack, onSave }) => {
  const [exerciseLog, setExerciseLog] = useState(session.exercises || {});
  const [rpe, setRpe] = useState(session.rpe || 7);
  const [pain, setPain] = useState(session.pain ?? 0);
  const [notes, setNotes] = useState(session.notes || '');

  const handleSave = () => {
    onSave({ exercises: exerciseLog, rpe, pain, notes });
    onBack();
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      <div className="max-w-2xl mx-auto p-5 pb-32">
        <button onClick={onBack} className="flex items-center gap-2 text-stone-500 hover:text-stone-300 mb-6 text-sm">
          <ChevronLeft size={16} /> BACK
        </button>
        <div className="text-xs tracking-[0.3em] text-amber-500 mb-2">WEEK {week} · {day.toUpperCase()}</div>
        <h1 className="text-3xl font-black mb-8">{workout.title}</h1>

        <div className="space-y-2 mb-8">
          {workout.exercises.map((ex, i) => (
            <div key={i} className="bg-stone-900 border border-stone-800 p-4">
              <div className="flex justify-between items-baseline mb-2">
                <div className="font-semibold">{ex.name}</div>
                <div className="text-xs text-amber-500 font-mono">{ex.sets}</div>
              </div>
              {ex.note && <div className="text-xs text-stone-500 mb-3">{ex.note}</div>}
              <input
                type="text"
                placeholder="Log: e.g. 60kg × 6,6,5,5"
                value={exerciseLog[i] || ''}
                onChange={(e) => setExerciseLog({ ...exerciseLog, [i]: e.target.value })}
                className="w-full bg-stone-950 border border-stone-800 px-3 py-2 text-sm focus:outline-none focus:border-amber-500/50 text-stone-100"
              />
            </div>
          ))}
        </div>

        <div className="space-y-6 mb-8">
          <div>
            <div className="flex justify-between items-baseline mb-3">
              <div className="text-xs tracking-wider text-stone-500">SESSION RPE (1-10)</div>
              <div className="text-2xl font-black">{rpe}</div>
            </div>
            <input type="range" min="1" max="10" value={rpe}
              onChange={(e) => setRpe(parseInt(e.target.value))}
              className="w-full text-amber-500" />
            <div className="text-xs text-stone-600 mt-1">
              {rpe <= 5 ? 'Easy' : rpe <= 7 ? 'Moderate' : rpe <= 8 ? 'Hard' : 'Very hard'}
            </div>
          </div>

          <div>
            <div className="flex justify-between items-baseline mb-3">
              <div className="text-xs tracking-wider text-stone-500">SHOULDER PAIN (0-10)</div>
              <div className={`text-2xl font-black ${
                pain <= 2 ? 'text-emerald-500' : pain <= 4 ? 'text-amber-500' : 'text-red-500'
              }`}>{pain}</div>
            </div>
            <input type="range" min="0" max="10" value={pain}
              onChange={(e) => setPain(parseInt(e.target.value))}
              className={`w-full ${pain <= 2 ? 'text-emerald-500' : pain <= 4 ? 'text-amber-500' : 'text-red-500'}`} />
            {pain >= 5 && (
              <div className="mt-3 p-3 bg-red-500/10 border border-red-500/30 text-xs text-red-300 flex items-start gap-2">
                <AlertCircle size={14} className="mt-0.5 flex-shrink-0" />
                <div>Pain over 4/10. Consider regressing load or contacting Julia. Don't push through this.</div>
              </div>
            )}
          </div>

          <div>
            <div className="text-xs tracking-wider text-stone-500 mb-3">NOTES</div>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)}
              placeholder="Form cues, energy, anything to remember..." rows={3}
              className="w-full bg-stone-900 border border-stone-800 px-3 py-2 text-sm focus:outline-none focus:border-amber-500/50 resize-none text-stone-100" />
          </div>
        </div>

        <button onClick={handleSave}
          className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-4 transition-colors tracking-wide">
          ✓ COMPLETE SESSION
        </button>
      </div>
    </div>
  );
};

const WeekView = ({ week, data, onBack, onSelectDay, onToggleRunning, onWeekChange }) => {
  const phase = getPhase(week);
  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      <div className="max-w-2xl mx-auto p-5 pb-24">
        <button onClick={onBack} className="flex items-center gap-2 text-stone-500 hover:text-stone-300 mb-6 text-sm">
          <ChevronLeft size={16} /> DASHBOARD
        </button>

        <div className="flex items-center justify-between mb-8">
          <button onClick={() => onWeekChange(Math.max(1, week - 1))} disabled={week === 1}
            className="text-stone-500 disabled:text-stone-800 hover:text-stone-300">
            <ChevronLeft size={20} />
          </button>
          <div className="text-center">
            <div className="text-xs tracking-[0.3em] text-stone-500">{phase.name.toUpperCase()}</div>
            <div className="text-3xl font-black">WEEK {week}</div>
          </div>
          <button onClick={() => onWeekChange(Math.min(8, week + 1))} disabled={week === 8}
            className="text-stone-500 disabled:text-stone-800 hover:text-stone-300">
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="space-y-2 mb-8">
          {['Mon', 'Tue', 'Thu', 'Sat'].map(day => {
            const w = getWorkoutForWeek(week, day);
            const key = `w${week}-${day}`;
            const done = data.sessions[key]?.completed;
            const session = data.sessions[key] || {};
            return (
              <button key={day} onClick={() => onSelectDay(day)}
                className={`w-full p-4 border text-left transition-all ${
                  done ? 'bg-emerald-500/5 border-emerald-500/30' : 'bg-stone-900 border-stone-800 hover:border-stone-700'
                }`}>
                <div className="flex items-center justify-between mb-1">
                  <div className="text-xs tracking-wider text-stone-500">{day.toUpperCase()}</div>
                  {done && (
                    <div className="flex gap-3 text-xs">
                      <span className="text-stone-500">RPE {session.rpe}</span>
                      <span className={`${session.pain <= 2 ? 'text-emerald-500' : session.pain <= 4 ? 'text-amber-500' : 'text-red-500'}`}>
                        Pain {session.pain}
                      </span>
                    </div>
                  )}
                </div>
                <div className="font-semibold">{w.title}</div>
              </button>
            );
          })}
        </div>

        {RUNNING[week] ? (
          <>
            <h3 className="text-xs tracking-[0.3em] text-stone-500 mb-3">ZONE 2 RUNNING</h3>
            <div className="bg-stone-900 border border-stone-800 p-5">
              <div className="text-sm text-stone-400 mb-2">{RUNNING[week].note}</div>
              <div className="text-xs text-stone-500 mb-4">Target: {RUNNING[week].duration}</div>
              <div className="flex gap-2">
                {[...Array(RUNNING[week].sessions)].map((_, i) => {
                  const done = data.running[`w${week}-${i}`]?.completed;
                  return (
                    <button key={i} onClick={() => onToggleRunning(week, i)}
                      className={`flex-1 py-3 text-xs font-bold tracking-wider transition-all ${
                        done ? 'bg-amber-500 text-stone-950' : 'border border-stone-700 text-stone-500 hover:border-amber-500/50'
                      }`}>
                      {done ? '✓ DONE' : `RUN ${i + 1}`}
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        ) : (
          <div className="bg-stone-900 border border-stone-800 p-5 text-center">
            <div className="text-xs tracking-wider text-stone-500 mb-1">RUNNING</div>
            <div className="text-sm text-stone-400">No running this week — let the shoulder settle.</div>
          </div>
        )}
      </div>
    </div>
  );
};

const CheckInModal = ({ week, onClose, onSubmit }) => {
  const [painAvg, setPainAvg] = useState(2);
  const [energy, setEnergy] = useState(7);
  const [sleep, setSleep] = useState(7);
  const [notes, setNotes] = useState('');

  return (
    <div className="fixed inset-0 bg-stone-950/95 flex items-end sm:items-center justify-center z-50 p-0 sm:p-6">
      <div className="bg-stone-900 border-t sm:border border-stone-800 w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <div className="text-xs tracking-[0.3em] text-amber-500 mb-1">WEEK {week} CHECK-IN</div>
              <h2 className="text-2xl font-black">How did it go?</h2>
            </div>
            <button onClick={onClose} className="text-stone-500 hover:text-stone-300">
              <X size={20} />
            </button>
          </div>

          <div className="space-y-6 mb-6">
            <div>
              <div className="flex justify-between items-baseline mb-2">
                <div className="text-xs tracking-wider text-stone-500">AVG SHOULDER PAIN THIS WEEK</div>
                <div className={`text-xl font-black ${
                  painAvg <= 2 ? 'text-emerald-500' : painAvg <= 4 ? 'text-amber-500' : 'text-red-500'
                }`}>{painAvg}</div>
              </div>
              <input type="range" min="0" max="10" value={painAvg}
                onChange={(e) => setPainAvg(parseInt(e.target.value))}
                className={`w-full ${painAvg <= 2 ? 'text-emerald-500' : painAvg <= 4 ? 'text-amber-500' : 'text-red-500'}`} />
            </div>

            <div>
              <div className="flex justify-between items-baseline mb-2">
                <div className="text-xs tracking-wider text-stone-500">ENERGY LEVEL</div>
                <div className="text-xl font-black">{energy}</div>
              </div>
              <input type="range" min="1" max="10" value={energy}
                onChange={(e) => setEnergy(parseInt(e.target.value))} className="w-full text-amber-500" />
            </div>

            <div>
              <div className="flex justify-between items-baseline mb-2">
                <div className="text-xs tracking-wider text-stone-500">SLEEP QUALITY</div>
                <div className="text-xl font-black">{sleep}</div>
              </div>
              <input type="range" min="1" max="10" value={sleep}
                onChange={(e) => setSleep(parseInt(e.target.value))} className="w-full text-amber-500" />
            </div>

            <div>
              <div className="text-xs tracking-wider text-stone-500 mb-2">NOTES FOR JULIA</div>
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={4}
                placeholder="Anything specific to bring up at the review..."
                className="w-full bg-stone-950 border border-stone-800 px-3 py-2 text-sm focus:outline-none focus:border-amber-500/50 resize-none text-stone-100" />
            </div>
          </div>

          <button onClick={() => onSubmit({ painAvg, energy, sleep, notes })}
            className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-4 transition-colors tracking-wide">
            SAVE CHECK-IN
          </button>
        </div>
      </div>
    </div>
  );
};
