/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Flame, 
  Activity, 
  Droplet, 
  Footprints, 
  TrendingUp, 
  Trophy, 
  Calendar, 
  Utensils, 
  Calculator, 
  Compass,
  AlertCircle,
  Plus,
  RefreshCw,
  Clock,
  Bell
} from "lucide-react";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  BarChart, 
  Bar, 
  LineChart, 
  Line,
  CartesianGrid
} from "recharts";
import { UserProfile, StepsLog, WaterLog } from "../types";
import { MOTIVATIONAL_QUOTES, generateDietRecommendation } from "../data";

interface DashboardViewProps {
  user: UserProfile;
  stepsLog: StepsLog;
  onUpdateSteps: (steps: number) => void;
  waterIntake: number; // in ml
  onUpdateWater: (ml: number) => void;
  caloriesBurned: number;
  onUpdateCalories: (kcal: number) => void;
  waterGoalMls?: number;
}

export default function DashboardView({
  user,
  stepsLog,
  onUpdateSteps,
  waterIntake,
  onUpdateWater,
  caloriesBurned,
  onUpdateCalories,
  waterGoalMls = 4000
}: DashboardViewProps) {
  const [quote, setQuote] = useState("");
  const [weightInput, setWeightInput] = useState(user.weight);
  const [weightHistory, setWeightHistory] = useState<{ date: string; weight: number }[]>([]);
  const [stepHistory, setStepHistory] = useState<{ date: string; steps: number }[]>([]);
  const [waterHistory, setWaterHistory] = useState<{ date: string; ml: number }[]>([]);
  const [caloriesHistory, setCaloriesHistory] = useState<{ date: string; kcal: number }[]>([]);
  const [notification, setNotification] = useState<string | null>(null);

  // Generate randomized but realistic historical data based on user profiles for charts
  useEffect(() => {
    // Pick a random motivational quote
    const randQuote = MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)];
    setQuote(randQuote);

    // Initialize historical data
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Today"];
    const baseW = user.weight;
    
    // Weight history (slight fluctuating downward/upward trend depending on goal)
    const weightTrend = days.map((day, i) => {
      let offset = 0;
      if (user.fitnessGoal === "Weight Loss" || user.fitnessGoal === "Fat Loss") {
        offset = -(i * 0.2);
      } else if (user.fitnessGoal === "Muscle Gain") {
        offset = +(i * 0.15);
      }
      return {
        date: day,
        weight: parseFloat((baseW + offset + (Math.random() * 0.3 - 0.15)).toFixed(1))
      };
    });
    setWeightHistory(weightTrend);

    // Step history
    const stepTrend = days.map((day, i) => {
      const isToday = i === days.length - 1;
      return {
        date: day,
        steps: isToday ? stepsLog.steps : Math.floor(7000 + Math.random() * 5000)
      };
    });
    setStepHistory(stepTrend);

    // Water history
    const waterTrend = days.map((day, i) => {
      const isToday = i === days.length - 1;
      return {
        date: day,
        ml: isToday ? waterIntake : Math.floor(2500 + Math.random() * 1800)
      };
    });
    setWaterHistory(waterTrend);

    // Calories Burned history
    const caloriesTrend = days.map((day, i) => {
      const isToday = i === days.length - 1;
      return {
        date: day,
        kcal: isToday ? caloriesBurned : Math.floor(300 + Math.random() * 400)
      };
    });
    setCaloriesHistory(caloriesTrend);
  }, [user.weight, user.fitnessGoal]);

  // Sync today's reactive stats with histories
  useEffect(() => {
    setStepHistory(prev => {
      if (prev.length === 0) return prev;
      const next = [...prev];
      next[next.length - 1] = { date: "Today", steps: stepsLog.steps };
      return next;
    });
  }, [stepsLog.steps]);

  useEffect(() => {
    setWaterHistory(prev => {
      if (prev.length === 0) return prev;
      const next = [...prev];
      next[next.length - 1] = { date: "Today", ml: waterIntake };
      return next;
    });
  }, [waterIntake]);

  useEffect(() => {
    setCaloriesHistory(prev => {
      if (prev.length === 0) return prev;
      const next = [...prev];
      next[next.length - 1] = { date: "Today", kcal: caloriesBurned };
      return next;
    });
  }, [caloriesBurned]);

  // BMI calculation
  const heightMeters = user.height / 100;
  const bmi = parseFloat((user.weight / (heightMeters * heightMeters)).toFixed(1));
  
  let bmiCategory = "Normal";
  let bmiColor = "text-emerald-500 border-emerald-500/20 bg-emerald-500/10";
  if (bmi < 18.5) {
    bmiCategory = "Underweight";
    bmiColor = "text-sky-400 border-sky-400/20 bg-sky-400/10";
  } else if (bmi >= 25 && bmi < 30) {
    bmiCategory = "Overweight";
    bmiColor = "text-amber-500 border-amber-500/20 bg-amber-500/10";
  } else if (bmi >= 30) {
    bmiCategory = "Obese";
    bmiColor = "text-rose-500 border-rose-500/20 bg-rose-500/10";
  }

  // BMR calculation (Mifflin-St Jeor Equation)
  // Men: BMR = 10W + 6.25H - 5A + 5
  // Women: BMR = 10W + 6.25H - 5A - 161
  let bmr = Math.round(10 * user.weight + 6.25 * user.height - 5 * user.age);
  if (user.gender === "Male") bmr += 5;
  else bmr -= 161;

  // Total Daily Energy Expenditure (TDEE) based on activity level
  const activityMultipliers = {
    Sedentary: 1.2,
    "Lightly Active": 1.375,
    "Moderately Active": 1.55,
    "Very Active": 1.725,
    "Extra Active": 1.9
  };
  const tdee = Math.round(bmr * (activityMultipliers[user.activityLevel] || 1.55));

  // Step calculations
  const stepsGoal = 10000;
  const stepPercentage = Math.min(100, Math.round((stepsLog.steps / stepsGoal) * 100));
  const stepDistance = parseFloat(((stepsLog.steps * 0.78) / 1000).toFixed(2)); // in km
  const stepsCalories = Math.round(stepsLog.steps * 0.04); // approx 0.04 calories per step

  // Water calculations
  const waterPercentage = Math.min(100, Math.round((waterIntake / waterGoalMls) * 100));
  const waterRemaining = Math.max(0, waterGoalMls - waterIntake);

  // Quick action additions
  const addWater = (amount: number) => {
    onUpdateWater(amount);
    triggerAlert(`Hydrated +${amount}ml! Stay fueled.`);
  };

  const addSteps = (amount: number) => {
    onUpdateSteps(amount);
    onUpdateCalories(Math.round(amount * 0.04));
    triggerAlert(`Logged +${amount} steps! Keep moving.`);
  };

  const triggerAlert = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  // Get weekday name
  const getTodayWeekday = () => {
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    return days[new Date().getDay()];
  };

  const todayDiet = generateDietRecommendation(user.weight, user.fitnessGoal, bmi, user.bodyType);

  return (
    <div className="space-y-6 pb-12 font-sans text-white">
      {/* Alert Notification */}
      {notification && (
        <div className="fixed top-6 right-6 z-50 bg-orange-500 text-black px-6 py-3.5 rounded-xl font-extrabold shadow-2xl flex items-center gap-2 animate-bounce border border-black/10">
          <Bell className="h-5 w-5 animate-pulse" />
          <span>{notification}</span>
        </div>
      )}

      {/* Hero Welcome Header */}
      <div className="relative overflow-hidden bg-zinc-950 border border-zinc-900 rounded-3xl p-6 md:p-8 shadow-xl shadow-orange-500/5">
        <div className="absolute right-0 top-0 h-full w-[40%] bg-gradient-to-l from-orange-500/10 to-transparent pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-bold text-orange-500 tracking-wider uppercase bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/20">
              Welcome back, champion
            </span>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight mt-1 text-white">
              PUSH HARDER, <span className="text-orange-500">{user.name.toUpperCase()}</span>
            </h1>
            <p className="text-zinc-400 italic text-sm md:text-base">
              "{quote}"
            </p>
          </div>
          <div className="bg-zinc-900/60 border border-zinc-800 p-4 rounded-2xl flex items-center gap-4 shrink-0">
            <Trophy className="h-10 w-10 text-orange-500 shrink-0" />
            <div>
              <p className="text-xs font-medium text-zinc-400">Current Streak</p>
              <p className="text-xl font-black text-white">5 Active Days</p>
              <p className="text-[10px] text-orange-400 font-bold uppercase mt-0.5">Gold Tier Achieved</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Core Tracking Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Step Tracker */}
        <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between h-56 group hover:border-orange-500/30 transition-all">
          <div className="flex items-center justify-between">
            <div className="bg-orange-500/10 p-2.5 rounded-xl text-orange-500">
              <Footprints className="h-6 w-6" />
            </div>
            {stepPercentage >= 100 && (
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 flex items-center gap-1">
                <Trophy className="h-3 w-3" /> Goal Met
              </span>
            )}
          </div>
          <div className="my-3">
            <p className="text-xs font-bold uppercase text-zinc-500 tracking-wider">Steps Counted</p>
            <p className="text-2xl font-black text-white mt-1">
              {stepsLog.steps.toLocaleString()} <span className="text-xs font-semibold text-zinc-400">/ 10,000</span>
            </p>
            {/* Progress bar */}
            <div className="w-full bg-zinc-900 h-2.5 rounded-full mt-2.5 overflow-hidden">
              <div 
                className="bg-orange-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${stepPercentage}%` }}
              />
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-zinc-900 pt-3">
            <div className="text-[11px] text-zinc-400">
              <span className="font-extrabold text-white">{stepDistance}km</span> walked | <span className="font-extrabold text-white">{stepsCalories}</span> kcal
            </div>
            <button 
              onClick={() => addSteps(1500)}
              className="bg-zinc-900 hover:bg-orange-500 hover:text-black p-1.5 rounded-lg text-zinc-400 transition-all"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Water Intake Reminder Tracker */}
        <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between h-56 group hover:border-orange-500/30 transition-all">
          <div className="flex items-center justify-between">
            <div className="bg-sky-500/10 p-2.5 rounded-xl text-sky-400">
              <Droplet className="h-6 w-6" />
            </div>
            {waterPercentage >= 100 ? (
              <span className="text-[10px] font-bold text-sky-400 bg-sky-500/10 px-2.5 py-1 rounded-full border border-sky-500/20">
                100% Hydrated
              </span>
            ) : (
              <span className="text-[10px] font-bold text-zinc-400 bg-zinc-900 px-2.5 py-1 rounded-full">
                Hourly Drink Mode
              </span>
            )}
          </div>
          <div className="my-3">
            <p className="text-xs font-bold uppercase text-zinc-500 tracking-wider">Water Logged</p>
            <p className="text-2xl font-black text-white mt-1">
              {(waterIntake / 1000).toFixed(2)}L <span className="text-xs font-semibold text-zinc-400">/ {(waterGoalMls / 1000)}L</span>
            </p>
            {/* Progress bar */}
            <div className="w-full bg-zinc-900 h-2.5 rounded-full mt-2.5 overflow-hidden">
              <div 
                className="bg-sky-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${waterPercentage}%` }}
              />
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-zinc-900 pt-3 gap-2">
            <div className="text-[11px] text-zinc-400 truncate">
              Need <span className="font-extrabold text-white">{(waterRemaining / 1000).toFixed(2)}L</span> more
            </div>
            <div className="flex gap-1.5 shrink-0">
              <button 
                onClick={() => addWater(250)}
                className="bg-zinc-900 hover:bg-sky-500 hover:text-white px-2 py-1 text-[10px] font-bold rounded-lg text-sky-400 transition-all border border-sky-500/10"
              >
                +250ml
              </button>
              <button 
                onClick={() => addWater(500)}
                className="bg-zinc-900 hover:bg-sky-500 hover:text-white px-2 py-1 text-[10px] font-bold rounded-lg text-sky-400 transition-all border border-sky-500/10"
              >
                +500ml
              </button>
            </div>
          </div>
        </div>

        {/* Calories Burned */}
        <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between h-56 group hover:border-orange-500/30 transition-all">
          <div className="flex items-center justify-between">
            <div className="bg-rose-500/10 p-2.5 rounded-xl text-rose-500">
              <Flame className="h-6 w-6" />
            </div>
            <span className="text-[10px] font-bold text-zinc-400 bg-zinc-900 px-2.5 py-1 rounded-full">
              Burn Focus
            </span>
          </div>
          <div className="my-3">
            <p className="text-xs font-bold uppercase text-zinc-500 tracking-wider">Active Calories Burned</p>
            <p className="text-2xl font-black text-white mt-1">
              {caloriesBurned} <span className="text-xs font-semibold text-zinc-400">kcal</span>
            </p>
            <p className="text-xs text-zinc-400 mt-2">
              TDEE target: <span className="text-zinc-300 font-bold">{tdee} kcal</span>
            </p>
          </div>
          <div className="flex items-center justify-between border-t border-zinc-900 pt-3">
            <span className="text-[10px] font-bold uppercase text-zinc-500">Increment Calories</span>
            <div className="flex gap-1">
              <button 
                onClick={() => onUpdateCalories(100)}
                className="bg-zinc-900 hover:bg-rose-500 hover:text-white px-2 py-1 text-[10px] font-bold rounded-lg text-rose-500 transition-all border border-rose-500/10"
              >
                +100 kcal
              </button>
              <button 
                onClick={() => onUpdateCalories(250)}
                className="bg-zinc-900 hover:bg-rose-500 hover:text-white px-2 py-1 text-[10px] font-bold rounded-lg text-rose-500 transition-all border border-rose-500/10"
              >
                +250 kcal
              </button>
            </div>
          </div>
        </div>

        {/* BMI & BMR Indicator Card */}
        <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between h-56 group hover:border-orange-500/30 transition-all">
          <div className="flex items-center justify-between">
            <div className="bg-teal-500/10 p-2.5 rounded-xl text-teal-400">
              <Activity className="h-6 w-6" />
            </div>
            <span className={`text-[10px] font-bold border px-2.5 py-0.5 rounded-full ${bmiColor}`}>
              {bmiCategory}
            </span>
          </div>
          <div className="my-3">
            <p className="text-xs font-bold uppercase text-zinc-500 tracking-wider">Body Index</p>
            <p className="text-2xl font-black text-white mt-1">
              BMI: {bmi} <span className="text-xs font-semibold text-zinc-400">Score</span>
            </p>
            <p className="text-xs text-zinc-400 mt-1">
              BMR: <span className="text-teal-400 font-bold">{bmr} kcal/day</span> baseline
            </p>
          </div>
          <div className="border-t border-zinc-900 pt-3">
            <div className="text-[11px] text-zinc-400">
              Body Type: <span className="text-white font-extrabold">{user.bodyType}</span>
            </div>
          </div>
        </div>

      </div>

      {/* Primary Goal Details, Warmups & Water Hourly Tracker Detail Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Today's Workout Quick View */}
        <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-orange-500" />
                <h3 className="text-lg font-black tracking-tight">Today's Workout</h3>
              </div>
              <span className="text-xs bg-zinc-900 text-orange-400 font-bold px-3 py-1 rounded-full border border-orange-500/10">
                {getTodayWeekday()}
              </span>
            </div>
            <div className="p-4 bg-zinc-900/40 border border-zinc-900 rounded-xl space-y-1">
              <p className="text-xs text-zinc-500 font-bold uppercase">Focus Area</p>
              <p className="text-base font-black text-white">Chest + Triceps Routine</p>
              <p className="text-xs text-zinc-400">Warmup routine + 4 heavy compound movements customized for {user.fitnessGoal}.</p>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-zinc-400">
                <span>Estimated Duration</span>
                <span className="font-extrabold text-white">45-50 Mins</span>
              </div>
              <div className="flex justify-between text-xs text-zinc-400">
                <span>Estimated Burn</span>
                <span className="font-extrabold text-orange-500">~640 Calories</span>
              </div>
              <div className="flex justify-between text-xs text-zinc-400">
                <span>Difficulty</span>
                <span className="font-extrabold text-amber-500">Intermediate</span>
              </div>
            </div>
          </div>
          <div className="pt-6 border-t border-zinc-900 mt-4">
            <p className="text-xs text-zinc-500 font-medium">Head over to the <span className="font-bold text-orange-500">Workout Planner</span> tab to launch the warmup countdown timer and track reps.</p>
          </div>
        </div>

        {/* Today's Diet Recommendations Quick View */}
        <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Utensils className="h-5 w-5 text-orange-500" />
                <h3 className="text-lg font-black tracking-tight">Today's Diet Brief</h3>
              </div>
              <span className="text-xs bg-zinc-900 text-zinc-400 font-bold px-3 py-1 rounded-full">
                {user.fitnessGoal}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-zinc-900/30 border border-zinc-900 rounded-xl text-center">
                <p className="text-[10px] text-zinc-500 uppercase font-bold">Protein</p>
                <p className="text-lg font-black text-orange-500 mt-0.5">{todayDiet.protein}g</p>
              </div>
              <div className="p-3 bg-zinc-900/30 border border-zinc-900 rounded-xl text-center">
                <p className="text-[10px] text-zinc-500 uppercase font-bold">Carbs</p>
                <p className="text-lg font-black text-white mt-0.5">{todayDiet.carbs}g</p>
              </div>
            </div>
            <div className="space-y-1 bg-zinc-900/40 p-3 rounded-xl border border-zinc-900">
              <p className="text-[10px] text-zinc-500 uppercase font-bold">Recommended Lunch</p>
              <p className="text-xs font-medium text-zinc-300 truncate">{todayDiet.meals.lunch}</p>
            </div>
          </div>
          <div className="pt-4 border-t border-zinc-900 mt-4">
            <div className="flex justify-between text-xs">
              <span className="text-zinc-500">Daily Calorie Target:</span>
              <span className="text-emerald-400 font-extrabold">{todayDiet.calories} kcal</span>
            </div>
          </div>
        </div>

        {/* Reminders & Hydration Schedule Status */}
        <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-orange-500" />
                <h3 className="text-lg font-black tracking-tight">Hourly Hydration Schedule</h3>
              </div>
              <span className="text-xs text-sky-400 font-bold">Active</span>
            </div>
            <div className="space-y-2 max-h-[140px] overflow-y-auto scrollbar-thin scrollbar-thumb-zinc-900 pr-1">
              <div className="flex items-center justify-between text-xs p-2 bg-zinc-900/30 rounded-lg">
                <span className="text-zinc-400">09:00 AM → Drink 250ml</span>
                <span className={waterIntake >= 250 ? "text-emerald-400 font-bold" : "text-zinc-600"}>{waterIntake >= 250 ? "Completed" : "Pending"}</span>
              </div>
              <div className="flex items-center justify-between text-xs p-2 bg-zinc-900/30 rounded-lg">
                <span className="text-zinc-400">10:00 AM → Drink 250ml</span>
                <span className={waterIntake >= 500 ? "text-emerald-400 font-bold" : "text-zinc-600"}>{waterIntake >= 500 ? "Completed" : "Pending"}</span>
              </div>
              <div className="flex items-center justify-between text-xs p-2 bg-zinc-900/30 rounded-lg">
                <span className="text-zinc-400">11:00 AM → Drink 250ml</span>
                <span className={waterIntake >= 750 ? "text-emerald-400 font-bold" : "text-zinc-600"}>{waterIntake >= 750 ? "Completed" : "Pending"}</span>
              </div>
              <div className="flex items-center justify-between text-xs p-2 bg-zinc-900/30 rounded-lg">
                <span className="text-zinc-400">12:00 PM → Drink 250ml</span>
                <span className={waterIntake >= 1000 ? "text-emerald-400 font-bold" : "text-zinc-600"}>{waterIntake >= 1000 ? "Completed" : "Pending"}</span>
              </div>
            </div>
          </div>
          <div className="pt-4 border-t border-zinc-900 mt-4 flex items-center justify-between text-xs">
            <span className="text-zinc-500">Wake-up: 5:30 AM</span>
            <span className="text-zinc-500">Sleep: 10:00 PM</span>
          </div>
        </div>

      </div>

      {/* Progress Analytics Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-black tracking-tight flex items-center gap-2">
          <TrendingUp className="h-6 w-6 text-orange-500" /> Progress Analytics
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Weight & BMI Trend */}
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-sm font-extrabold uppercase text-zinc-400 tracking-wider">Weight & BMI Progress</h4>
                <p className="text-xs text-zinc-500">Monitoring body fluctuations over the past week</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block w-3 h-3 bg-orange-500 rounded-full" />
                <span className="text-[10px] text-zinc-400 uppercase font-bold">Weight (kg)</span>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weightHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f97316" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" stroke="#52525b" fontSize={11} tickLine={false} />
                  <YAxis domain={['dataMin - 1', 'dataMax + 1']} stroke="#52525b" fontSize={11} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", borderRadius: "8px" }} labelStyle={{ color: "#a1a1aa" }} />
                  <Area type="monotone" dataKey="weight" stroke="#f97316" strokeWidth={2.5} fillOpacity={1} fill="url(#weightGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Steps & Water History Chart */}
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-sm font-extrabold uppercase text-zinc-400 tracking-wider">Hourly Water vs Steps History</h4>
                <p className="text-xs text-zinc-500">Correlating metabolic movements and hydration logs</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-1.5">
                  <span className="inline-block w-3 h-3 bg-sky-400 rounded-full" />
                  <span className="text-[10px] text-zinc-400 uppercase font-bold">Water (ml)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="inline-block w-3 h-3 bg-orange-400 rounded-full" />
                  <span className="text-[10px] text-zinc-400 uppercase font-bold">Steps</span>
                </div>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stepHistory.map((item, idx) => ({
                  date: item.date,
                  steps: item.steps,
                  water: waterHistory[idx]?.ml || 2000
                }))} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="date" stroke="#52525b" fontSize={11} tickLine={false} />
                  <YAxis stroke="#52525b" fontSize={11} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", borderRadius: "8px" }} />
                  <Bar dataKey="water" fill="#38bdf8" radius={[4, 4, 0, 0]} barSize={16} />
                  <Bar dataKey="steps" fill="#fb923c" radius={[4, 4, 0, 0]} barSize={16} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Active Calories Burned Trend */}
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-sm font-extrabold uppercase text-zinc-400 tracking-wider">Active Energy Consumption Trend</h4>
                <p className="text-xs text-zinc-500">Historical look at active calories burned through daily movement</p>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="inline-block w-3 h-3 bg-rose-500 rounded-full" />
                <span className="text-[10px] text-zinc-400 uppercase font-bold">Calories (kcal)</span>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={caloriesHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="date" stroke="#52525b" fontSize={11} tickLine={false} />
                  <YAxis stroke="#52525b" fontSize={11} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", borderRadius: "8px" }} />
                  <Line type="monotone" dataKey="kcal" stroke="#f43f5e" strokeWidth={3} activeDot={{ r: 8 }} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Workout Consistency */}
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6">
            <div>
              <h4 className="text-sm font-extrabold uppercase text-zinc-400 tracking-wider">Weekly Workout Consistency</h4>
              <p className="text-xs text-zinc-500">Completed sets and training intensity rating</p>
            </div>
            <div className="mt-8 grid grid-cols-7 gap-2">
              {[
                { day: "Mon", status: "completed", focus: "Chest" },
                { day: "Tue", status: "completed", focus: "Back" },
                { day: "Wed", status: "completed", focus: "Legs" },
                { day: "Thu", status: "missed", focus: "Rest" },
                { day: "Fri", status: "completed", focus: "Chest/Back" },
                { day: "Sat", status: "pending", focus: "FullBody" },
                { day: "Sun", status: "pending", focus: "Yoga" }
              ].map((item, idx) => (
                <div key={idx} className="bg-zinc-900 border border-zinc-800 p-3 rounded-xl flex flex-col items-center justify-between text-center gap-2">
                  <span className="text-[10px] text-zinc-400 uppercase font-black">{item.day}</span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black ${
                    item.status === "completed" 
                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" 
                      : item.status === "missed"
                      ? "bg-zinc-800 text-zinc-600"
                      : "bg-orange-500/10 text-orange-400 border border-orange-500/20 border-dashed"
                  }`}>
                    {item.status === "completed" ? "✔" : item.status === "missed" ? "✖" : "●"}
                  </div>
                  <span className="text-[8px] text-zinc-500 uppercase truncate max-w-full font-semibold">{item.focus}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-zinc-400 mt-6 text-center">Consistency score is currently at <span className="font-extrabold text-orange-500">83%</span> this month. Keep up the momentum!</p>
          </div>

        </div>
      </div>
    </div>
  );
}
