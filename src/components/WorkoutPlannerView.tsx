/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Sparkles, 
  TrendingUp, 
  Flame, 
  ChevronRight, 
  Clock, 
  Dumbbell, 
  CheckCircle,
  BrainCircuit,
  Target
} from "lucide-react";
import { DailyWorkout, Exercise, UserProfile } from "../types";
import { WEEKLY_WORKOUTS, WARMUP_ROUTINE, GOALS_RECOMMENDATIONS } from "../data";

interface WorkoutPlannerViewProps {
  user: UserProfile;
}

export default function WorkoutPlannerView({ user }: WorkoutPlannerViewProps) {
  const [selectedDay, setSelectedDay] = useState<string>("Monday");
  const [smartEngineEnabled, setSmartEngineEnabled] = useState<boolean>(true);
  
  // Warmup timer states
  const [warmupActive, setWarmupActive] = useState<boolean>(false);
  const [currentWarmupIdx, setCurrentWarmupIdx] = useState<number>(0);
  const [secondsLeft, setSecondsLeft] = useState<number>(WARMUP_ROUTINE[0].duration);
  const [completedWarmup, setCompletedWarmup] = useState<boolean>(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Strength score & progress metrics (interactive simulations)
  const [completedExercises, setCompletedExercises] = useState<Record<string, boolean>>({});
  const [strengthScore, setStrengthScore] = useState<number>(78);

  // Clear timer on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // Timer logic
  useEffect(() => {
    if (warmupActive && secondsLeft > 0) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft(prev => prev - 1);
      }, 1000);
    } else if (secondsLeft === 0) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      
      // Move to next warmup exercise
      if (currentWarmupIdx < WARMUP_ROUTINE.length - 1) {
        const nextIdx = currentWarmupIdx + 1;
        setCurrentWarmupIdx(nextIdx);
        setSecondsLeft(WARMUP_ROUTINE[nextIdx].duration);
      } else {
        // Warmup complete!
        setWarmupActive(false);
        setCompletedWarmup(true);
      }
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [warmupActive, secondsLeft, currentWarmupIdx]);

  const toggleWarmup = () => {
    setWarmupActive(!warmupActive);
  };

  const resetWarmup = () => {
    setWarmupActive(false);
    setCurrentWarmupIdx(0);
    setSecondsLeft(WARMUP_ROUTINE[0].duration);
    setCompletedWarmup(false);
  };

  const selectWarmupStep = (idx: number) => {
    setWarmupActive(false);
    setCurrentWarmupIdx(idx);
    setSecondsLeft(WARMUP_ROUTINE[idx].duration);
    setCompletedWarmup(false);
  };

  // Helper to format MM:SS
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  // Smart Engine calculations
  const goalParams = GOALS_RECOMMENDATIONS[user.fitnessGoal] || GOALS_RECOMMENDATIONS["General Fitness"];
  
  // Calculate a Strength Score based on age, height, weight, activity levels
  useEffect(() => {
    let score = 65; // Base
    if (user.activityLevel === "Moderately Active") score += 10;
    else if (user.activityLevel === "Very Active") score += 18;
    else if (user.activityLevel === "Extra Active") score += 25;
    else if (user.activityLevel === "Lightly Active") score += 5;

    if (user.fitnessGoal === "Strength Building") score += 8;
    else if (user.fitnessGoal === "Muscle Gain") score += 4;

    if (user.age >= 20 && user.age <= 35) score += 7; // Peak age
    else if (user.age > 35 && user.age <= 48) score += 3;

    setStrengthScore(Math.min(100, score));
  }, [user.age, user.activityLevel, user.fitnessGoal]);

  const activeDayWorkout = WEEKLY_WORKOUTS.find(w => w.day === selectedDay) || WEEKLY_WORKOUTS[0];

  const toggleExerciseCheck = (exName: string) => {
    setCompletedExercises(prev => {
      const updated = { ...prev, [exName]: !prev[exName] };
      // Dynamically bump strength score slightly on completion
      const completedCount = Object.values(updated).filter(Boolean).length;
      if (completedCount > 0) {
        setStrengthScore(Math.min(100, Math.round(78 + (completedCount * 1.5))));
      }
      return updated;
    });
  };

  // Adjust exercise parameters with Smart Recommendation Engine active
  const getSmartAdjustedExercise = (ex: Exercise): Exercise => {
    if (!smartEngineEnabled) return ex;

    // Deep adjustments based on User Goal
    let adjustedSets = ex.sets;
    let adjustedReps = ex.reps;
    let adjustedRest = ex.restSeconds;
    let adjustedIntensity = "Moderate";
    let adjustedCalories = ex.caloriesBurned;

    if (user.fitnessGoal === "Weight Loss" || user.fitnessGoal === "Fat Loss") {
      adjustedSets = Math.max(3, ex.sets - 1);
      adjustedReps = "12 - 15";
      adjustedRest = Math.round(ex.restSeconds * 0.7); // Less rest, high metabolic output
      adjustedIntensity = "Extreme Burn";
      adjustedCalories = Math.round(ex.caloriesBurned * 1.25);
    } else if (user.fitnessGoal === "Muscle Gain") {
      adjustedSets = ex.sets; // Maintain
      adjustedReps = "8 - 12"; // Hypertrophy sweetspot
      adjustedRest = 90;
      adjustedIntensity = "Hypertrophy Elite";
      adjustedCalories = Math.round(ex.caloriesBurned * 1.1);
    } else if (user.fitnessGoal === "Strength Building") {
      adjustedSets = ex.sets + 1; // More heavy sets
      adjustedReps = "4 - 6"; // Low rep power range
      adjustedRest = Math.max(120, ex.restSeconds * 1.4); // Longer rest to reload ATP
      adjustedIntensity = "Heavy Power Load";
      adjustedCalories = Math.round(ex.caloriesBurned * 1.15);
    } else {
      adjustedSets = ex.sets;
      adjustedReps = "10 - 12";
      adjustedRest = ex.restSeconds;
      adjustedIntensity = "Optimal Functional";
    }

    // Additional bio-modifiers
    if (user.bodyType === "Ectomorph" && user.fitnessGoal === "Muscle Gain") {
      // Ectomorphs need lower volume but heavier intensity and longer rest to build mass
      adjustedSets = Math.max(3, adjustedSets - 1);
      adjustedRest = Math.min(120, adjustedRest + 15);
    } else if (user.bodyType === "Endomorph" && (user.fitnessGoal === "Weight Loss" || user.fitnessGoal === "Fat Loss")) {
      // Endomorphs benefit from active recovery and super-sets
      adjustedRest = Math.max(30, adjustedRest - 10);
    }

    return {
      ...ex,
      sets: adjustedSets,
      reps: adjustedReps,
      restSeconds: adjustedRest,
      difficulty: ex.difficulty, // keep original
      caloriesBurned: adjustedCalories
    };
  };

  // Compute Muscle Focus Distribution
  const getMuscleFocusDistribution = () => {
    const focus: Record<string, number> = { Chest: 0, Arms: 0, Legs: 0, Back: 0, Core: 0, Shoulders: 0 };
    WEEKLY_WORKOUTS.forEach(w => {
      w.exercises.forEach(ex => {
        const target = ex.target.toLowerCase();
        if (target.includes("chest")) focus.Chest += 1;
        else if (target.includes("bicep") || target.includes("tricep") || target.includes("arm")) focus.Arms += 1;
        else if (target.includes("leg") || target.includes("calf") || target.includes("squat") || target.includes("hamstring")) focus.Legs += 1;
        else if (target.includes("back") || target.includes("row") || target.includes("pull")) focus.Back += 1;
        else if (target.includes("core") || target.includes("plank") || target.includes("abs")) focus.Core += 1;
        else if (target.includes("shoulder") || target.includes("press")) focus.Shoulders += 1;
      });
    });
    return focus;
  };

  const focusDist = getMuscleFocusDistribution();

  return (
    <div className="space-y-6 pb-12 text-white font-sans">
      
      {/* Header and Toggle Button */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight">WEEKLY WORKOUT PLANNER</h1>
          <p className="text-sm text-zinc-400">Manage your schedules, track sets, and experience AI training mechanics.</p>
        </div>

        {/* Smart Recommendation Engine Toggle */}
        <button
          onClick={() => setSmartEngineEnabled(!smartEngineEnabled)}
          className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-extrabold transition-all border shadow-lg ${
            smartEngineEnabled 
              ? "bg-orange-500 text-black border-orange-400 shadow-orange-500/10" 
              : "bg-zinc-900 border-zinc-800 text-zinc-400"
          }`}
        >
          <BrainCircuit className={`h-5 w-5 ${smartEngineEnabled ? "animate-pulse" : ""}`} />
          <span>{smartEngineEnabled ? "MAXFIT Smart Engine: ACTIVE" : "Enable Smart Recommendations"}</span>
        </button>
      </div>

      {/* Week Day Selector Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-zinc-900">
        {WEEKLY_WORKOUTS.map(workout => (
          <button
            key={workout.day}
            onClick={() => setSelectedDay(workout.day)}
            className={`px-5 py-3.5 rounded-xl font-bold text-sm shrink-0 transition-all border ${
              selectedDay === workout.day 
                ? "bg-orange-500 text-black border-orange-400 font-black" 
                : "bg-zinc-950 text-zinc-400 border-zinc-900 hover:border-zinc-800 hover:text-white"
            }`}
          >
            {workout.day}
            <span className={`block text-[10px] mt-0.5 ${selectedDay === workout.day ? "text-black/60 font-semibold" : "text-zinc-500"}`}>
              {workout.focus.split(" ")[0]}
            </span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Warmup Routine Section */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Flame className="h-5 w-5 text-orange-500 animate-pulse" />
                <h3 className="text-lg font-black tracking-tight">Active Warmup</h3>
              </div>
              <span className="text-xs bg-zinc-900 px-2.5 py-1 text-zinc-400 font-bold rounded-full">
                5-10 Minutes
              </span>
            </div>

            {/* Countdown timer body */}
            <div className="bg-zinc-900/40 border border-zinc-900 p-5 rounded-xl flex flex-col items-center justify-center text-center">
              {completedWarmup ? (
                <div className="space-y-2 py-4">
                  <CheckCircle className="h-12 w-12 text-emerald-500 mx-auto" />
                  <p className="text-base font-extrabold text-white">Warmup Completed!</p>
                  <p className="text-xs text-zinc-400">Your body is fully primed for high-performance training.</p>
                </div>
              ) : (
                <div className="space-y-1 w-full">
                  <p className="text-[10px] uppercase font-black tracking-widest text-orange-500">
                    Step {currentWarmupIdx + 1} of {WARMUP_ROUTINE.length}
                  </p>
                  <p className="text-xl font-black text-white">{WARMUP_ROUTINE[currentWarmupIdx].name}</p>
                  <p className="text-xs text-zinc-500">{WARMUP_ROUTINE[currentWarmupIdx].description}</p>
                  
                  {/* Digital timer display */}
                  <div className="text-5xl font-black text-white py-4 font-mono select-none tracking-tight">
                    {formatTime(secondsLeft)}
                  </div>

                  <div className="flex items-center justify-center gap-3 pt-1">
                    <button 
                      onClick={toggleWarmup}
                      className={`p-3 rounded-full flex items-center justify-center transition-all ${
                        warmupActive ? "bg-zinc-800 text-zinc-300 hover:bg-zinc-700" : "bg-orange-500 text-black hover:bg-orange-600"
                      }`}
                    >
                      {warmupActive ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 fill-black" />}
                    </button>
                    <button 
                      onClick={resetWarmup}
                      className="p-3 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 rounded-full flex items-center justify-center transition-all"
                    >
                      <RotateCcw className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Steps interactive selector */}
            <div className="mt-5 space-y-2">
              <p className="text-xs font-bold uppercase text-zinc-500 tracking-wider">Warmup Sequence Steps</p>
              <div className="space-y-1.5">
                {WARMUP_ROUTINE.map((step, idx) => (
                  <button
                    key={idx}
                    onClick={() => selectWarmupStep(idx)}
                    className={`w-full text-left p-3.5 rounded-xl text-xs flex items-center justify-between border transition-all ${
                      currentWarmupIdx === idx && !completedWarmup
                        ? "bg-zinc-900 border-orange-500/20 text-orange-400" 
                        : "bg-zinc-950 border-zinc-900 hover:border-zinc-800 text-zinc-400"
                    }`}
                  >
                    <span className="font-bold">{step.name}</span>
                    <span className="font-mono text-[10px] opacity-80">{formatTime(step.duration)}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Strength Scoring & Focus Area Stats */}
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 space-y-4">
            <h3 className="text-lg font-black tracking-tight flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-orange-500" /> Body Movement Analysis
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-zinc-900/40 p-4 border border-zinc-900 rounded-xl">
                <p className="text-[10px] text-zinc-500 uppercase font-black tracking-wider">Target Reps</p>
                <p className="text-base font-black text-white mt-1">{goalParams.repsRange}</p>
                <p className="text-[10px] text-zinc-500 mt-1">{user.fitnessGoal}</p>
              </div>

              <div className="bg-zinc-900/40 p-4 border border-zinc-900 rounded-xl">
                <p className="text-[10px] text-zinc-500 uppercase font-black tracking-wider">Strength Score</p>
                <p className="text-2xl font-black text-orange-500 mt-0.5">{strengthScore}%</p>
                <p className="text-[10px] text-zinc-500 mt-0.5">Optimized Performance</p>
              </div>
            </div>

            {/* Muscle focus distribution visualization */}
            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase text-zinc-500 tracking-wider">Muscle Focus Area Distribution</p>
              <div className="space-y-2">
                {Object.entries(focusDist).map(([muscle, score]) => {
                  const percent = Math.min(100, Math.round((score / 4) * 100));
                  return (
                    <div key={muscle} className="space-y-1">
                      <div className="flex justify-between text-[11px] text-zinc-400 font-bold">
                        <span>{muscle}</span>
                        <span>{percent}%</span>
                      </div>
                      <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-orange-500 h-full rounded-full" style={{ width: `${percent}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>

        {/* Selected Day Workout Exercises List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-zinc-900 pb-4 mb-5 gap-3">
              <div>
                <h3 className="text-xl font-black tracking-tight flex items-center gap-2">
                  <Dumbbell className="h-5.5 w-5.5 text-orange-500" /> {selectedDay.toUpperCase()} ROUTINE
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">Focus Area: <span className="font-extrabold text-white">{activeDayWorkout.focus}</span></p>
              </div>
              
              {/* Smart Recommendation Engine status display */}
              {smartEngineEnabled && (
                <div className="flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs px-3 py-1.5 rounded-xl font-extrabold">
                  <Sparkles className="h-4 w-4 shrink-0 animate-spin" />
                  <span>AI Rec Adjusted Parameters</span>
                </div>
              )}
            </div>

            {/* Exercises Cards */}
            <div className="space-y-4">
              {activeDayWorkout.exercises.map((ex, index) => {
                const adjustedEx = getSmartAdjustedExercise(ex);
                const isChecked = completedExercises[adjustedEx.name] || false;
                
                return (
                  <div 
                    key={index}
                    onClick={() => toggleExerciseCheck(adjustedEx.name)}
                    className={`p-4 border rounded-xl flex items-center justify-between transition-all cursor-pointer select-none group relative overflow-hidden ${
                      isChecked
                        ? "bg-zinc-900/20 border-emerald-500/20 opacity-70"
                        : "bg-zinc-950 border-zinc-900 hover:border-zinc-800"
                    }`}
                  >
                    {/* Background glows */}
                    <div className="absolute top-0 left-0 h-full w-1 bg-transparent group-hover:bg-orange-500 transition-all" />
                    
                    <div className="flex items-center gap-4">
                      {/* Checkbox */}
                      <div className={`w-5.5 h-5.5 rounded-md flex items-center justify-center border transition-all shrink-0 ${
                        isChecked 
                          ? "bg-emerald-500 border-emerald-400 text-black" 
                          : "border-zinc-700 group-hover:border-zinc-500 bg-zinc-900"
                      }`}>
                        {isChecked && <CheckCircle className="h-4 w-4 stroke-[3]" />}
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className={`text-sm md:text-base font-black tracking-tight transition-all ${isChecked ? "line-through text-zinc-500" : "text-white"}`}>
                            {adjustedEx.name}
                          </h4>
                          <span className="text-[10px] font-bold text-zinc-500 bg-zinc-900 px-2 py-0.5 rounded">
                            {adjustedEx.target}
                          </span>
                        </div>

                        {/* Metrics bar */}
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-zinc-400 font-medium">
                          <div>Sets: <span className="text-white font-extrabold">{adjustedEx.sets}</span></div>
                          <div>Reps: <span className="text-white font-extrabold">{adjustedEx.reps}</span></div>
                          <div>Rest: <span className="text-white font-extrabold">{adjustedEx.restSeconds}s</span></div>
                          <div>Burn: <span className="text-orange-500 font-extrabold">{adjustedEx.caloriesBurned} kcal</span></div>
                          {smartEngineEnabled && (
                            <span className="text-[9px] text-orange-400 bg-orange-500/5 border border-orange-500/10 px-1.5 py-0.5 rounded font-bold uppercase">
                              Smart adjusted
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="shrink-0 flex items-center gap-2">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${
                        adjustedEx.difficulty === "Advanced"
                          ? "text-rose-400 border-rose-500/20 bg-rose-500/5"
                          : adjustedEx.difficulty === "Intermediate"
                          ? "text-amber-400 border-amber-500/20 bg-amber-500/5"
                          : "text-sky-400 border-sky-400/20 bg-sky-400/5"
                      }`}>
                        {adjustedEx.difficulty}
                      </span>
                      <ChevronRight className="h-5 w-5 text-zinc-600 group-hover:text-zinc-400" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Smart engine details when active */}
            {smartEngineEnabled && (
              <div className="mt-6 p-4 bg-orange-500/5 border border-orange-500/10 rounded-xl space-y-2">
                <div className="flex items-center gap-2">
                  <Target className="h-4 w-4 text-orange-400" />
                  <p className="text-xs font-black text-orange-400 uppercase tracking-wider">AI RECOMMENDATION STRATEGY</p>
                </div>
                <p className="text-xs text-zinc-300">
                  Currently executing <span className="text-white font-bold">{goalParams.intensityText}</span> training routines because your goal is set to <span className="text-orange-400 font-bold">{user.fitnessGoal}</span>. Rep ranges target <span className="text-white font-bold">{goalParams.repsRange}</span> for peak mechanical fatigue and energy pathways.
                </p>
              </div>
            )}
            
          </div>
        </div>

      </div>

    </div>
  );
}
