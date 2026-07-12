/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { User, ShieldCheck, Dumbbell, Save, RefreshCw, Activity, Sparkles, Scale } from "lucide-react";
import { UserProfile } from "../types";

interface ProfileViewProps {
  user: UserProfile;
  onUpdateUser: (newUser: UserProfile) => void;
  onLogout: () => void;
}

export default function ProfileView({ user, onUpdateUser, onLogout }: ProfileViewProps) {
  const [name, setName] = useState(user.name);
  const [age, setAge] = useState(user.age);
  const [gender, setGender] = useState(user.gender);
  const [height, setHeight] = useState(user.height);
  const [weight, setWeight] = useState(user.weight);
  const [goal, setGoal] = useState(user.fitnessGoal);
  const [activity, setActivity] = useState(user.activityLevel);
  const [bodyType, setBodyType] = useState(user.bodyType);

  const [notification, setNotification] = useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    const updated: UserProfile = {
      name,
      age: Number(age),
      gender,
      height: Number(height),
      weight: Number(weight),
      fitnessGoal: goal,
      activityLevel: activity,
      bodyType
    };

    onUpdateUser(updated);
    triggerNotification("Bio indicators successfully synchronized with global state!");
  };

  const triggerNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className="space-y-6 pb-12 text-white font-sans max-w-4xl mx-auto">
      
      {/* Alert */}
      {notification && (
        <div className="fixed top-6 right-6 z-50 bg-orange-500 text-black px-6 py-3.5 rounded-xl font-extrabold shadow-2xl flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 animate-pulse" />
          <span>{notification}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-900 pb-5">
        <div>
          <h1 className="text-3xl font-black tracking-tight flex items-center gap-2">
            <User className="h-8 w-8 text-orange-500" /> PROFILE MANAGEMENT
          </h1>
          <p className="text-sm text-zinc-400">Configure your anthropometric inputs to recalculate dynamic BMR & workout rep-ranges.</p>
        </div>

        <button
          onClick={onLogout}
          className="bg-zinc-900 hover:bg-rose-500 hover:text-white px-5 py-2.5 rounded-xl text-xs font-bold border border-zinc-800 transition-all cursor-pointer"
        >
          Exit Profile / Logout
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left column visual summary card */}
        <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 h-fit text-center space-y-4">
          <div className="w-20 h-20 bg-orange-500/10 border-2 border-orange-500/30 text-orange-500 rounded-2xl flex items-center justify-center mx-auto text-3xl font-black">
            {name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="text-lg font-black text-white">{name}</h3>
            <p className="text-xs text-zinc-500 uppercase tracking-widest mt-0.5">{goal}</p>
          </div>

          <div className="grid grid-cols-3 gap-2 py-4 border-t border-b border-zinc-900 text-center">
            <div>
              <p className="text-[10px] text-zinc-500 uppercase font-bold">Weight</p>
              <p className="text-sm font-black text-white mt-1">{weight}kg</p>
            </div>
            <div className="border-l border-r border-zinc-900">
              <p className="text-[10px] text-zinc-500 uppercase font-bold">Height</p>
              <p className="text-sm font-black text-white mt-1">{height}cm</p>
            </div>
            <div>
              <p className="text-[10px] text-zinc-500 uppercase font-bold">Age</p>
              <p className="text-sm font-black text-white mt-1">{age}y</p>
            </div>
          </div>

          <div className="p-3 bg-zinc-900/40 rounded-xl border border-zinc-900 flex items-center gap-2 text-[11px] text-zinc-400 text-left">
            <Sparkles className="h-4 w-4 text-orange-500 shrink-0" />
            <span>Body Class: <strong className="text-white">{bodyType}</strong></span>
          </div>
        </div>

        {/* Right column Form */}
        <div className="md:col-span-2 bg-zinc-950 border border-zinc-900 rounded-2xl p-6">
          <form onSubmit={handleSave} className="space-y-4">
            <h3 className="text-base font-black tracking-tight text-zinc-400 mb-4 uppercase">Anthropometric Variables</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1.5">Athlete Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3.5 text-xs focus:outline-none focus:border-orange-500 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1.5">Age</label>
                  <input
                    type="number"
                    required
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3.5 text-xs focus:outline-none focus:border-orange-500 text-white"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1.5">Gender</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as any)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-xs focus:outline-none focus:border-orange-500 text-zinc-300"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1.5">Height (cm)</label>
                <input
                  type="number"
                  required
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3.5 text-xs focus:outline-none focus:border-orange-500 text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1.5">Weight (kg)</label>
                <input
                  type="number"
                  required
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3.5 text-xs focus:outline-none focus:border-orange-500 text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1.5">Training Goal</label>
                <select
                  value={goal}
                  onChange={(e) => setGoal(e.target.value as any)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-xs focus:outline-none focus:border-orange-500 text-zinc-300"
                >
                  <option value="Weight Loss">Weight Loss</option>
                  <option value="Muscle Gain">Muscle Gain</option>
                  <option value="Strength Building">Strength Building</option>
                  <option value="Fat Loss">Fat Loss</option>
                  <option value="General Fitness">General Fitness</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1.5">Activity Factor</label>
                <select
                  value={activity}
                  onChange={(e) => setActivity(e.target.value as any)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-xs focus:outline-none focus:border-orange-500 text-zinc-300"
                >
                  <option value="Sedentary">Sedentary</option>
                  <option value="Lightly Active">Lightly Active</option>
                  <option value="Moderately Active">Moderately Active</option>
                  <option value="Very Active">Very Active</option>
                  <option value="Extra Active">Extra Active</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1.5">Body Somatic Class</label>
                <select
                  value={bodyType}
                  onChange={(e) => setBodyType(e.target.value as any)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-xs focus:outline-none focus:border-orange-500 text-zinc-300"
                >
                  <option value="Ectomorph">Ectomorph</option>
                  <option value="Mesomorph">Mesomorph</option>
                  <option value="Endomorph">Endomorph</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 text-black font-extrabold text-xs px-6 py-3.5 rounded-xl transition-all flex items-center gap-2 shadow-lg shadow-orange-500/10 active:scale-[0.98]"
            >
              <Save className="h-4.5 w-4.5" /> Save Anthropometric State
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}
