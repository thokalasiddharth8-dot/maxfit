/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Utensils, 
  Plus, 
  Trash2, 
  Scale, 
  Droplet, 
  Check, 
  Dumbbell, 
  PieChart, 
  Calendar, 
  Award,
  AlertCircle
} from "lucide-react";
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  LineChart, 
  Line,
  PieChart as RePieChart,
  Pie,
  Cell
} from "recharts";
import { UserProfile, Meal } from "../types";
import { generateDietRecommendation } from "../data";

interface DietViewProps {
  user: UserProfile;
}

export default function DietView({ user }: DietViewProps) {
  // Generate recommendations based on bio
  const bmi = parseFloat((user.weight / ((user.height / 100) * (user.height / 100))).toFixed(1));
  const dietPlan = generateDietRecommendation(user.weight, user.fitnessGoal, bmi, user.bodyType);

  // States
  const [meals, setMeals] = useState<Meal[]>([]);
  const [mealName, setMealName] = useState("");
  const [mealType, setMealType] = useState<Meal["type"]>("Breakfast");
  const [calories, setCalories] = useState("");
  const [protein, setProtein] = useState("");
  const [carbs, setCarbs] = useState("");
  const [fat, setFat] = useState("");

  const [notification, setNotification] = useState<string | null>(null);

  // Default healthy quick meals for easy selection
  const quickSelects = [
    { name: "Double Egg Omelet + Spinach", cal: 180, pro: 16, carb: 3, fat: 12 },
    { name: "Grilled Chicken Breast (200g)", cal: 330, pro: 62, carb: 0, fat: 7 },
    { name: "Greek Yogurt (0%) + Honey", cal: 150, pro: 18, carb: 17, fat: 0 },
    { name: "Whey Protein Shake", cal: 130, pro: 25, carb: 3, fat: 1.5 },
    { name: "Baked Sweet Potato (150g)", cal: 135, pro: 3, carb: 31, fat: 0.2 },
    { name: "Sirloin Steak + Asparagus", cal: 420, pro: 48, carb: 4, fat: 22 }
  ];

  // Initialize with some mock default meals for today so it looks full
  useEffect(() => {
    const saved = localStorage.getItem("maxfit_meals");
    if (saved) {
      setMeals(JSON.parse(saved));
    } else {
      const initial: Meal[] = [
        {
          id: "1",
          type: "Breakfast",
          name: "Oatmeal with Almonds & Blueberries",
          calories: 320,
          protein: 12,
          carbs: 54,
          fat: 8,
          timestamp: new Date().toISOString()
        },
        {
          id: "2",
          type: "Lunch",
          name: "Grilled Chicken with Brown Rice & Broccoli",
          calories: 550,
          protein: 48,
          carbs: 60,
          fat: 9,
          timestamp: new Date().toISOString()
        }
      ];
      setMeals(initial);
      localStorage.setItem("maxfit_meals", JSON.stringify(initial));
    }
  }, []);

  const handleLogMeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mealName || !calories) {
      triggerNotification("Please fill out at least the Meal Name and Calories.");
      return;
    }

    const newMeal: Meal = {
      id: Date.now().toString(),
      type: mealType,
      name: mealName,
      calories: Number(calories),
      protein: Number(protein) || 0,
      carbs: Number(carbs) || 0,
      fat: Number(fat) || 0,
      timestamp: new Date().toISOString()
    };

    const updated = [...meals, newMeal];
    setMeals(updated);
    localStorage.setItem("maxfit_meals", JSON.stringify(updated));

    // Reset fields
    setMealName("");
    setCalories("");
    setProtein("");
    setCarbs("");
    setFat("");
    triggerNotification("Meal logged successfully!");
  };

  const handleQuickSelect = (q: typeof quickSelects[0]) => {
    setMealName(q.name);
    setCalories(String(q.cal));
    setProtein(String(q.pro));
    setCarbs(String(q.carb));
    setFat(String(q.fat));
  };

  const handleDeleteMeal = (id: string) => {
    const updated = meals.filter(m => m.id !== id);
    setMeals(updated);
    localStorage.setItem("maxfit_meals", JSON.stringify(updated));
    triggerNotification("Meal deleted.");
  };

  const triggerNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  // Logged totals calculation
  const totalCal = meals.reduce((acc, m) => acc + m.calories, 0);
  const totalPro = meals.reduce((acc, m) => acc + m.protein, 0);
  const totalCarb = meals.reduce((acc, m) => acc + m.carbs, 0);
  const totalFat = meals.reduce((acc, m) => acc + m.fat, 0);

  // Percentage macro calculations
  const calPercent = Math.min(100, Math.round((totalCal / dietPlan.calories) * 100));
  const proPercent = Math.min(100, Math.round((totalPro / dietPlan.protein) * 100));
  const carbPercent = Math.min(100, Math.round((totalCarb / dietPlan.carbs) * 100));
  const fatPercent = Math.min(100, Math.round((totalFat / dietPlan.fat) * 100));

  // Pie chart macros breakdown
  const pieData = [
    { name: "Protein (g)", value: totalPro || 1, color: "#f97316" },
    { name: "Carbs (g)", value: totalCarb || 1, color: "#38bdf8" },
    { name: "Fat (g)", value: totalFat || 1, color: "#e879f9" }
  ];

  // Mock macro tracking history for Charts (Weekly / Monthly)
  const weeklyMacroHistory = [
    { day: "Mon", pro: 140, carb: 210, fat: 65, kcal: 2100 },
    { day: "Tue", pro: 155, carb: 240, fat: 70, kcal: 2350 },
    { day: "Wed", pro: 160, carb: 260, fat: 72, kcal: 2450 },
    { day: "Thu", pro: 120, carb: 180, fat: 55, kcal: 1800 },
    { day: "Fri", pro: 145, carb: 230, fat: 68, kcal: 2200 },
    { day: "Sat", pro: 135, carb: 220, fat: 60, kcal: 2050 },
    { day: "Today", pro: totalPro, carb: totalCarb, fat: totalFat, kcal: totalCal }
  ];

  return (
    <div className="space-y-6 pb-12 text-white font-sans">
      
      {/* Notifications */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 bg-orange-500 text-black px-6 py-3 rounded-xl font-bold text-sm shadow-xl flex items-center gap-2">
          <Check className="h-4 w-4 stroke-[3]" />
          <span>{notification}</span>
        </div>
      )}

      {/* Header */}
      <div>
        <h1 className="text-3xl font-black tracking-tight">DIET & NUTRITION ENGINE</h1>
        <p className="text-sm text-zinc-400">Review your customized meal plans, log whole foods, and view macro distribution analytics.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Diet Plan Recommendations */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Scale className="h-5 w-5 text-orange-500" />
                <h3 className="text-lg font-black tracking-tight">Personalized Diet Plan</h3>
              </div>
              <span className="text-[10px] font-bold text-orange-400 bg-orange-500/10 border border-orange-500/20 px-2 py-0.5 rounded">
                {user.fitnessGoal}
              </span>
            </div>

            <p className="text-xs text-zinc-400 mb-5 leading-relaxed">
              Based on your age ({user.age}), body type ({user.bodyType}), and weight ({user.weight}kg), the MAXFIT Engine recommends a daily calorie baseline of <span className="font-bold text-orange-500">{dietPlan.calories} kcal</span>.
            </p>

            {/* Recommended meals sequence */}
            <div className="space-y-4">
              <div className="bg-zinc-900/40 border border-zinc-900 p-3.5 rounded-xl space-y-1">
                <p className="text-[10px] font-black uppercase text-orange-500">Breakfast</p>
                <p className="text-xs font-semibold text-zinc-300 leading-normal">{dietPlan.meals.breakfast}</p>
              </div>

              <div className="bg-zinc-900/40 border border-zinc-900 p-3.5 rounded-xl space-y-1">
                <p className="text-[10px] font-black uppercase text-orange-500">Lunch</p>
                <p className="text-xs font-semibold text-zinc-300 leading-normal">{dietPlan.meals.lunch}</p>
              </div>

              <div className="bg-zinc-900/40 border border-zinc-900 p-3.5 rounded-xl space-y-1">
                <p className="text-[10px] font-black uppercase text-orange-500">Dinner</p>
                <p className="text-xs font-semibold text-zinc-300 leading-normal">{dietPlan.meals.dinner}</p>
              </div>

              <div className="bg-zinc-900/40 border border-zinc-900 p-3.5 rounded-xl space-y-1">
                <p className="text-[10px] font-black uppercase text-orange-500">Snack & Shake</p>
                <p className="text-xs font-semibold text-zinc-300 leading-normal">{dietPlan.meals.snack}</p>
              </div>
            </div>

            <div className="mt-5 border-t border-zinc-900 pt-4 flex items-center justify-between">
              <div className="flex items-center gap-1 text-xs text-zinc-400">
                <Droplet className="h-4 w-4 text-sky-400" />
                <span>Water recommendation:</span>
              </div>
              <span className="text-xs font-black text-white">{dietPlan.waterLiters} Liters</span>
            </div>
          </div>

          {/* Quick Select Foods Box */}
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6">
            <h3 className="text-base font-black tracking-tight mb-3 flex items-center gap-2">
              <Award className="h-5 w-5 text-orange-500" /> Clean Quick-Logs
            </h3>
            <p className="text-xs text-zinc-500 mb-4">Click to populate the logging form instantly.</p>
            <div className="grid grid-cols-2 gap-2">
              {quickSelects.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuickSelect(q)}
                  className="bg-zinc-900 hover:bg-orange-500/10 hover:border-orange-500/30 text-left p-2.5 rounded-xl border border-zinc-800 text-[11px] font-semibold text-zinc-300 truncate transition-all"
                >
                  {q.name}
                  <span className="block text-[9px] font-medium text-zinc-500 mt-0.5">{q.cal} cal | {q.pro}g pro</span>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Diet Tracker & Logger */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Log form */}
            <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6">
              <h3 className="text-lg font-black tracking-tight mb-4 flex items-center gap-2">
                <Utensils className="h-5 w-5 text-orange-500" /> Log Meal Entry
              </h3>

              <form onSubmit={handleLogMeal} className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-wider text-zinc-500 mb-1">Meal Period</label>
                    <select
                      value={mealType}
                      onChange={(e) => setMealType(e.target.value as any)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-orange-500 text-zinc-300"
                    >
                      <option value="Breakfast">Breakfast</option>
                      <option value="Lunch">Lunch</option>
                      <option value="Dinner">Dinner</option>
                      <option value="Snack">Snack</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-wider text-zinc-500 mb-1">Calories (kcal)</label>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 350"
                      value={calories}
                      onChange={(e) => setCalories(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-zinc-500 mb-1">Meal Item Description</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Grilled Chicken Salad"
                    value={mealName}
                    onChange={(e) => setMealName(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-wider text-zinc-500 mb-1">Protein (g)</label>
                    <input
                      type="number"
                      placeholder="g"
                      value={protein}
                      onChange={(e) => setProtein(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-wider text-zinc-500 mb-1">Carbs (g)</label>
                    <input
                      type="number"
                      placeholder="g"
                      value={carbs}
                      onChange={(e) => setCarbs(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-wider text-zinc-500 mb-1">Fat (g)</label>
                    <input
                      type="number"
                      placeholder="g"
                      value={fat}
                      onChange={(e) => setFat(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-black font-extrabold text-xs py-3 rounded-xl mt-3 transition-all flex items-center justify-center gap-1.5"
                >
                  <Plus className="h-4 w-4 stroke-[3]" /> Log Daily Intake
                </button>
              </form>
            </div>

            {/* Todays Progress */}
            <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-black tracking-tight mb-4 flex items-center gap-2">
                  <PieChart className="h-5 w-5 text-orange-500" /> Logged vs Goal
                </h3>

                <div className="space-y-3.5">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-zinc-400">Calories Total</span>
                      <span>{totalCal} / {dietPlan.calories} kcal ({calPercent}%)</span>
                    </div>
                    <div className="w-full bg-zinc-900 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-orange-500 h-full rounded-full transition-all" style={{ width: `${calPercent}%` }} />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-zinc-400">Proteins Goal</span>
                      <span>{totalPro}g / {dietPlan.protein}g ({proPercent}%)</span>
                    </div>
                    <div className="w-full bg-zinc-900 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-orange-400 h-full rounded-full transition-all" style={{ width: `${proPercent}%` }} />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-zinc-400">Carbs Goal</span>
                      <span>{totalCarb}g / {dietPlan.carbs}g ({carbPercent}%)</span>
                    </div>
                    <div className="w-full bg-zinc-900 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-sky-400 h-full rounded-full transition-all" style={{ width: `${carbPercent}%` }} />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-zinc-400">Fats Goal</span>
                      <span>{totalFat}g / {dietPlan.fat}g ({fatPercent}%)</span>
                    </div>
                    <div className="w-full bg-zinc-900 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-fuchsia-400 h-full rounded-full transition-all" style={{ width: `${fatPercent}%` }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-zinc-900 pt-3 mt-4 flex items-center gap-2 text-[10px] text-zinc-500 font-semibold">
                <AlertCircle className="h-4 w-4 text-orange-400/70" />
                <span>Adjust macros according to weekly weight changes.</span>
              </div>
            </div>

          </div>

          {/* Today's Logged Meals List */}
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6">
            <h3 className="text-lg font-black tracking-tight mb-4">Today's Logged Meals</h3>
            {meals.length === 0 ? (
              <p className="text-xs text-zinc-500 italic py-4 text-center">No meals logged yet today. Build fuel!</p>
            ) : (
              <div className="space-y-3">
                {meals.map((m) => (
                  <div 
                    key={m.id}
                    className="p-3.5 bg-zinc-900/30 border border-zinc-900 rounded-xl flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="bg-zinc-900 p-2 rounded-lg text-orange-500 font-extrabold text-[10px] uppercase w-16 text-center shrink-0">
                        {m.type}
                      </div>
                      <div>
                        <p className="text-xs md:text-sm font-black text-white">{m.name}</p>
                        <p className="text-[10px] text-zinc-500 font-medium">
                          {m.protein}g Protein | {m.carbs}g Carbs | {m.fat}g Fat
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="text-xs md:text-sm font-black text-orange-500 shrink-0">
                        {m.calories} kcal
                      </span>
                      <button 
                        onClick={() => handleDeleteMeal(m.id)}
                        className="text-zinc-600 hover:text-rose-500 transition-all p-1"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Macro Progress Weekly Charts */}
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-sm font-extrabold uppercase text-zinc-400 tracking-wider">Weekly Calorie & Protein Balance</h4>
                <p className="text-xs text-zinc-500">Comparing calories vs targeted macro thresholds</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-1">
                  <span className="inline-block w-2.5 h-2.5 bg-orange-500 rounded-full" />
                  <span className="text-[9px] text-zinc-500 uppercase font-black">Protein (g)</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="inline-block w-2.5 h-2.5 bg-sky-500 rounded-full" />
                  <span className="text-[9px] text-zinc-500 uppercase font-black">Carbs (g)</span>
                </div>
              </div>
            </div>
            
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyMacroHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="day" stroke="#52525b" fontSize={11} tickLine={false} />
                  <YAxis stroke="#52525b" fontSize={11} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a" }} />
                  <Bar dataKey="pro" fill="#f97316" stackId="a" radius={[2, 2, 0, 0]} barSize={14} />
                  <Bar dataKey="carb" fill="#38bdf8" stackId="a" radius={[2, 2, 0, 0]} barSize={14} />
                  <Bar dataKey="fat" fill="#e879f9" stackId="a" radius={[4, 4, 0, 0]} barSize={14} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
