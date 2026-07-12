/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Calculator, 
  HelpCircle, 
  Dumbbell, 
  Activity, 
  Heart, 
  Sparkles,
  Scale,
  Zap,
  CheckCircle2
} from "lucide-react";
import { UserProfile } from "../types";

export default function CalculatorView() {
  const [age, setAge] = useState<number>(26);
  const [height, setHeight] = useState<number>(178); // in cm
  const [weight, setWeight] = useState<number>(75); // in kg
  const [gender, setGender] = useState<"Male" | "Female" | "Other">("Male");
  const [activity, setActivity] = useState<UserProfile["activityLevel"]>("Moderately Active");
  const [goal, setGoal] = useState<UserProfile["fitnessGoal"]>("Muscle Gain");

  // Body Type Questions for advanced detection
  const [wristSize, setWristSize] = useState<string>("medium"); // small, medium, large
  const [boneStructure, setBoneStructure] = useState<string>("athletic"); // narrow, athletic, wide
  const [metabolism, setMetabolism] = useState<string>("moderate"); // fast, moderate, slow

  // Calculations
  const heightInMeters = height / 100;
  const bmi = parseFloat((weight / (heightInMeters * heightInMeters)).toFixed(1));

  let bmiCategory = "Normal";
  let bmiDesc = "You are in the optimal weight range for your height. Maintain consistency!";
  let bmiPercent = 50; // default middle
  let bmiColor = "bg-emerald-500";
  let bmiBorderColor = "border-emerald-500/20";
  let bmiBgColor = "bg-emerald-500/10";
  let bmiTextColor = "text-emerald-400";

  if (bmi < 18.5) {
    bmiCategory = "Underweight";
    bmiDesc = "Your BMI is lower than ideal. Focus on structured calorie surplus and resistance training.";
    bmiPercent = Math.max(10, Math.round((bmi / 18.5) * 35));
    bmiColor = "bg-sky-500";
    bmiBorderColor = "border-sky-500/20";
    bmiBgColor = "bg-sky-500/10";
    bmiTextColor = "text-sky-400";
  } else if (bmi >= 25 && bmi < 30) {
    bmiCategory = "Overweight";
    bmiDesc = "Your BMI lands in the overweight range. A steady daily calorie deficit will benefit your heart and joints.";
    bmiPercent = 55 + Math.min(25, Math.round(((bmi - 25) / 5) * 20));
    bmiColor = "bg-amber-500";
    bmiBorderColor = "border-amber-500/20";
    bmiBgColor = "bg-amber-500/10";
    bmiTextColor = "text-amber-400";
  } else if (bmi >= 30) {
    bmiCategory = "Obese";
    bmiDesc = "Your BMI indicates obesity. Prioritize active cardiovascular conditioning and clinical calorie logs.";
    bmiPercent = 80 + Math.min(15, Math.round(((bmi - 30) / 10) * 15));
    bmiColor = "bg-rose-500";
    bmiBorderColor = "border-rose-500/20";
    bmiBgColor = "bg-rose-500/10";
    bmiTextColor = "text-rose-400";
  }

  // Mifflin-St Jeor
  let bmr = Math.round(10 * weight + 6.25 * height - 5 * age);
  if (gender === "Male") bmr += 5;
  else if (gender === "Female") bmr -= 161;
  else bmr -= 78; // neutral

  const activityMultipliers = {
    Sedentary: 1.2,
    "Lightly Active": 1.375,
    "Moderately Active": 1.55,
    "Very Active": 1.725,
    "Extra Active": 1.9
  };
  const tdee = Math.round(bmr * (activityMultipliers[activity] || 1.55));

  // Goal calorie adjustment
  let adjustedCal = tdee;
  if (goal === "Weight Loss" || goal === "Fat Loss") adjustedCal -= 500;
  else if (goal === "Muscle Gain") adjustedCal += 350;
  else if (goal === "Strength Building") adjustedCal += 250;

  // Body Type Detection Algorithm
  const getDetectedBodyType = () => {
    let ectoPoints = 0;
    let mesoPoints = 0;
    let endoPoints = 0;

    // Wrist
    if (wristSize === "small") ectoPoints += 3;
    else if (wristSize === "medium") mesoPoints += 3;
    else endoPoints += 3;

    // Bone
    if (boneStructure === "narrow") ectoPoints += 3;
    else if (boneStructure === "athletic") mesoPoints += 3;
    else endoPoints += 3;

    // Metabolism
    if (metabolism === "fast") ectoPoints += 3;
    else if (metabolism === "moderate") mesoPoints += 3;
    else endoPoints += 3;

    if (ectoPoints > mesoPoints && ectoPoints > endoPoints) return "Ectomorph";
    if (endoPoints > ectoPoints && endoPoints > mesoPoints) return "Endomorph";
    return "Mesomorph";
  };

  const detectedBodyType = getDetectedBodyType();

  // Custom descriptions
  const bodyTypeDescriptions = {
    Ectomorph: {
      traits: "Naturally thin, fast metabolic rates, narrow bone structure, small joints.",
      strategy: "Focus on heavy compound lifts, shorter intense workout sessions, and a consistent high-calorie, protein-rich diet.",
      difficulty: "Hard Gainer"
    },
    Mesomorph: {
      traits: "Naturally athletic, wide shoulders, narrow waist, excellent muscular recovery rates.",
      strategy: "Highly responsive. Balance resistance training with active cardio. Flexible dieting works wonders.",
      difficulty: "Optimal Gainer"
    },
    Endomorph: {
      traits: "Naturally strong, blocky bone structures, slower resting metabolic rate, high fat storage.",
      strategy: "Emphasize high-volume workouts with minimal rest periods, active cardio intervals, and lower carbohydrate intake.",
      difficulty: "Easy Gainer"
    }
  };

  return (
    <div className="space-y-6 pb-12 text-white font-sans">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black tracking-tight">BODY ANALYSIS CALCULATOR</h1>
        <p className="text-sm text-zinc-400">Calculate elite health indices, metabolic benchmarks, and analyze bone structure for body classification.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Input Parameters Form */}
        <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 h-fit">
          <h3 className="text-lg font-black tracking-tight mb-4 flex items-center gap-2">
            <Calculator className="h-5 w-5 text-orange-500" /> Bio Parameters
          </h3>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1.5">Age (Years)</label>
                <input
                  type="number"
                  min="12"
                  max="100"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm focus:outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1.5">Gender</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as any)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm focus:outline-none focus:border-orange-500 text-zinc-300"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1.5">Height (cm)</label>
                <input
                  type="number"
                  min="100"
                  max="250"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm focus:outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1.5">Weight (kg)</label>
                <input
                  type="number"
                  min="30"
                  max="300"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm focus:outline-none focus:border-orange-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1.5">Activity Level</label>
              <select
                value={activity}
                onChange={(e) => setActivity(e.target.value as any)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm focus:outline-none focus:border-orange-500 text-zinc-300"
              >
                <option value="Sedentary">Sedentary (Little to no exercise)</option>
                <option value="Lightly Active">Lightly Active (1-3 days/week)</option>
                <option value="Moderately Active">Moderately Active (3-5 days/week)</option>
                <option value="Very Active">Very Active (6-7 days/week)</option>
                <option value="Extra Active">Extra Active (Heavy physical labor / athletic level)</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1.5">Primary Fitness Goal</label>
              <select
                value={goal}
                onChange={(e) => setGoal(e.target.value as any)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm focus:outline-none focus:border-orange-500 text-zinc-300"
              >
                <option value="Weight Loss">Weight Loss</option>
                <option value="Muscle Gain">Muscle Gain</option>
                <option value="Strength Building">Strength Building</option>
                <option value="Fat Loss">Fat Loss</option>
                <option value="General Fitness">General Fitness</option>
              </select>
            </div>
          </div>

          {/* Dynamic Small summary inside form */}
          <div className="mt-6 p-4 bg-zinc-900/40 border border-zinc-900 rounded-xl space-y-1">
            <p className="text-[10px] uppercase font-black text-zinc-500">Fast Calculation Check</p>
            <p className="text-xs text-zinc-400">BMI score reacts instantaneously to any height or weight modifications.</p>
          </div>
        </div>

        {/* Results display: BMI, BMR, TDEE */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* BMI Gauge Visuals */}
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6">
            <div className="flex items-center justify-between border-b border-zinc-900 pb-4 mb-4">
              <div>
                <h3 className="text-base font-black tracking-tight uppercase text-zinc-400">BMI Indicator (Body Mass Index)</h3>
                <p className="text-xs text-zinc-500">Evaluated score: weight ratio against height</p>
              </div>
              <span className={`px-4 py-1.5 text-xs font-extrabold border rounded-xl ${bmiTextColor} ${bmiBorderColor} ${bmiBgColor}`}>
                {bmiCategory} ({bmi})
              </span>
            </div>

            {/* Visual slider gauge */}
            <div className="space-y-4">
              <div className="relative pt-6">
                {/* Pointer marker */}
                <div 
                  className="absolute top-0 flex flex-col items-center -translate-x-1/2 transition-all duration-500"
                  style={{ left: `${bmiPercent}%` }}
                >
                  <span className={`px-2 py-0.5 text-[10px] font-black rounded text-black ${bmiColor}`}>
                    {bmi}
                  </span>
                  <div className="w-1.5 h-2.5 bg-orange-500 mt-0.5 clip-triangle" />
                </div>

                {/* Meter track */}
                <div className="w-full h-3 rounded-full bg-zinc-900 flex overflow-hidden">
                  <div className="w-[30%] bg-sky-500/80" title="Underweight ( < 18.5)" />
                  <div className="w-[30%] bg-emerald-500/80" title="Normal (18.5 - 24.9)" />
                  <div className="w-[20%] bg-amber-500/80" title="Overweight (25 - 29.9)" />
                  <div className="w-[20%] bg-rose-500/80" title="Obese ( >= 30)" />
                </div>

                {/* Meter scale label */}
                <div className="flex justify-between text-[10px] text-zinc-500 font-bold uppercase pt-1">
                  <span>Underweight</span>
                  <span>Normal</span>
                  <span>Overweight</span>
                  <span>Obese</span>
                </div>
              </div>

              <div className="p-4 bg-zinc-900/30 border border-zinc-900 rounded-xl flex gap-3">
                <Scale className="h-5 w-5 text-orange-500 shrink-0" />
                <p className="text-xs text-zinc-400 leading-normal">{bmiDesc}</p>
              </div>
            </div>
          </div>

          {/* Metabolic Benchmarks */}
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6">
            <h3 className="text-base font-black tracking-tight uppercase text-zinc-400 border-b border-zinc-900 pb-4 mb-5">Metabolic Benchmarks</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              <div className="bg-zinc-900/40 p-4 border border-zinc-900 rounded-xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-zinc-500">
                    <Heart className="h-4 w-4 text-rose-500" />
                    <span className="text-[10px] font-black uppercase tracking-wider">BMR Baseline</span>
                  </div>
                  <p className="text-2xl font-black text-white mt-1.5">{bmr}</p>
                  <p className="text-[10px] text-zinc-500 mt-1 uppercase font-bold">Kcal/day minimum</p>
                </div>
                <p className="text-[10px] text-zinc-500 leading-normal mt-3">Basal Metabolic Rate: minimal fuel required to stay alive at absolute rest.</p>
              </div>

              <div className="bg-zinc-900/40 p-4 border border-zinc-900 rounded-xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-zinc-500">
                    <Activity className="h-4 w-4 text-sky-400" />
                    <span className="text-[10px] font-black uppercase tracking-wider">TDEE Intake</span>
                  </div>
                  <p className="text-2xl font-black text-white mt-1.5">{tdee}</p>
                  <p className="text-[10px] text-zinc-500 mt-1 uppercase font-bold">Kcal/day burn rate</p>
                </div>
                <p className="text-[10px] text-zinc-500 leading-normal mt-3">Total Daily Energy Expenditure: includes activity and workout thermogenesis multipliers.</p>
              </div>

              <div className="bg-zinc-900/40 p-4 border border-zinc-900 rounded-xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-zinc-500">
                    <Zap className="h-4 w-4 text-orange-400 animate-pulse" />
                    <span className="text-[10px] font-black uppercase tracking-wider">Goal Adjusted</span>
                  </div>
                  <p className="text-2xl font-black text-orange-500 mt-1.5">{adjustedCal}</p>
                  <p className="text-[10px] text-zinc-500 mt-1 uppercase font-bold">Kcal/day target</p>
                </div>
                <p className="text-[10px] text-zinc-500 leading-normal mt-3">Target calorie requirements customized to accelerate your <span className="font-bold text-orange-500">{goal}</span> goal.</p>
              </div>

            </div>
          </div>

          {/* Interactive Body Type Detection Questionnaire */}
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute right-0 top-0 w-32 h-32 bg-orange-500/5 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center justify-between border-b border-zinc-900 pb-4 mb-4">
              <div>
                <h3 className="text-base font-black tracking-tight uppercase text-zinc-400">Classify Body Type (Somatic Index)</h3>
                <p className="text-xs text-zinc-500">Bone structure, joint frames, and metabolic speeds</p>
              </div>
              <span className="text-xs bg-orange-500 text-black font-extrabold px-3 py-1 rounded-full flex items-center gap-1.5">
                <Sparkles className="h-4 w-4" /> {detectedBodyType}
              </span>
            </div>

            {/* Questions selectors */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
              
              <div className="space-y-1.5">
                <label className="block text-[10px] uppercase font-bold text-zinc-500">1. Wrist bone size</label>
                <select
                  value={wristSize}
                  onChange={(e) => setWristSize(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-orange-500 text-zinc-300"
                >
                  <option value="small">Small / Fragile (wraps past thumb)</option>
                  <option value="medium">Medium / Symmetric (just touches)</option>
                  <option value="large">Large / Broad (does not touch)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[10px] uppercase font-bold text-zinc-500">2. Bone frame width</label>
                <select
                  value={boneStructure}
                  onChange={(e) => setBoneStructure(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-orange-500 text-zinc-300"
                >
                  <option value="narrow">Narrow (slender, small shoulders)</option>
                  <option value="athletic">Athletic (v-taper waist, standard)</option>
                  <option value="wide">Wide / Blocky (heavy joints, stocky)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[10px] uppercase font-bold text-zinc-500">3. Resting Metabolism</label>
                <select
                  value={metabolism}
                  onChange={(e) => setMetabolism(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-orange-500 text-zinc-300"
                >
                  <option value="fast">Extremely Fast (burns fuel easily)</option>
                  <option value="moderate">Steady / Balanced</option>
                  <option value="slow">Slow (stores reserves quickly)</option>
                </select>
              </div>

            </div>

            {/* Detection detail block */}
            <div className="p-4 bg-zinc-900/30 border border-zinc-900 rounded-xl space-y-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-orange-500" />
                <p className="text-sm font-black text-white">Detection Match: {detectedBodyType}</p>
              </div>
              <div className="space-y-1 text-xs text-zinc-400">
                <p><span className="font-extrabold text-zinc-300">Traits:</span> {bodyTypeDescriptions[detectedBodyType].traits}</p>
                <p><span className="font-extrabold text-zinc-300">Optimal Strategy:</span> {bodyTypeDescriptions[detectedBodyType].strategy}</p>
                <p><span className="font-extrabold text-zinc-300">Classification Tier:</span> <span className="text-orange-400 font-bold">{bodyTypeDescriptions[detectedBodyType].difficulty}</span></p>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
