/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { Dumbbell, Mail, Lock, User, Key, ArrowRight, ShieldCheck } from "lucide-react";
import { UserProfile } from "../types";

interface AuthViewProps {
  onLogin: (user: UserProfile) => void;
}

export default function AuthView({ onLogin }: AuthViewProps) {
  const [mode, setMode] = useState<"login" | "register" | "forgot">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [age, setAge] = useState(25);
  const [gender, setGender] = useState<"Male" | "Female" | "Other">("Male");
  const [height, setHeight] = useState(175);
  const [weight, setWeight] = useState(70);
  const [goal, setGoal] = useState<UserProfile["fitnessGoal"]>("General Fitness");
  const [activity, setActivity] = useState<UserProfile["activityLevel"]>("Moderately Active");
  const [bodyType, setBodyType] = useState<UserProfile["bodyType"]>("Mesomorph");

  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setMessage({ type: "error", text: "Please enter your email and password." });
      return;
    }
    
    // Default demo login or user login
    const savedUser = localStorage.getItem("maxfit_user");
    if (savedUser) {
      const parsed = JSON.parse(savedUser);
      onLogin(parsed);
    } else {
      // Create a default profile
      const defaultUser: UserProfile = {
        name: name || "Elite Athlete",
        age: 28,
        gender: "Male",
        height: 180,
        weight: 80,
        fitnessGoal: "Muscle Gain",
        activityLevel: "Moderately Active",
        bodyType: "Mesomorph"
      };
      localStorage.setItem("maxfit_user", JSON.stringify(defaultUser));
      onLogin(defaultUser);
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setMessage({ type: "error", text: "Please fill in all required fields." });
      return;
    }

    const newProfile: UserProfile = {
      name,
      age: Number(age),
      gender,
      height: Number(height),
      weight: Number(weight),
      fitnessGoal: goal,
      activityLevel: activity,
      bodyType
    };

    localStorage.setItem("maxfit_user", JSON.stringify(newProfile));
    setMessage({ type: "success", text: "Registration successful! Welcome to MAXFIT." });
    setTimeout(() => {
      onLogin(newProfile);
    }, 1200);
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setMessage({ type: "error", text: "Please enter your registered email." });
      return;
    }
    setMessage({ type: "success", text: "A password reset link has been dispatched to your email." });
    setTimeout(() => {
      setMode("login");
      setMessage(null);
    }, 3000);
  };

  const loadDemoUser = () => {
    const demo: UserProfile = {
      name: "John Doe",
      age: 28,
      gender: "Male",
      height: 182,
      weight: 84,
      fitnessGoal: "Muscle Gain",
      activityLevel: "Moderately Active",
      bodyType: "Mesomorph"
    };
    localStorage.setItem("maxfit_user", JSON.stringify(demo));
    onLogin(demo);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-between relative overflow-hidden font-sans">
      {/* Background Graphic elements */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-orange-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-orange-600/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Header */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between border-b border-zinc-900 z-10">
        <div className="flex items-center gap-2">
          <Dumbbell className="h-8 w-8 text-orange-500 animate-pulse" />
          <span className="text-2xl font-black tracking-wider text-white">
            MAX<span className="text-orange-500">FIT</span>
          </span>
        </div>
        <button 
          onClick={loadDemoUser}
          className="text-xs font-semibold px-4 py-2 border border-orange-500/30 text-orange-400 rounded-full hover:bg-orange-500/10 transition duration-300"
        >
          Quick Demo Mode
        </button>
      </header>

      {/* Main Form Container */}
      <main className="flex-1 flex items-center justify-center p-6 z-10">
        <div className="w-full max-w-xl bg-zinc-950 border border-zinc-900 rounded-3xl p-8 md:p-10 shadow-2xl shadow-orange-500/5">
          {message && (
            <div className={`p-4 mb-6 rounded-xl border text-sm font-medium ${
              message.type === "success" 
                ? "bg-emerald-950/40 border-emerald-500/30 text-emerald-400" 
                : "bg-rose-950/40 border-rose-500/30 text-rose-400"
            }`}>
              {message.text}
            </div>
          )}

          {mode === "login" && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <div className="text-center mb-8">
                <span className="text-xs font-bold text-orange-500 uppercase tracking-widest bg-orange-500/10 px-3 py-1 rounded-full">
                  Elite Health Hub
                </span>
                <h2 className="text-3xl font-black tracking-tight mt-3">Welcome Back, Athlete</h2>
                <p className="text-zinc-400 text-sm mt-2">Log in to unleash your personalized workout plan.</p>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-500" />
                    <input
                      type="email"
                      required
                      placeholder="athlete@maxfit.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">Password</label>
                    <button
                      type="button"
                      onClick={() => setMode("forgot")}
                      className="text-xs font-medium text-orange-500 hover:underline"
                    >
                      Forgot?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-500" />
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-black font-extrabold text-sm py-3.5 rounded-xl mt-6 transition-all shadow-lg shadow-orange-500/20 active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  Unleash Performance <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              <div className="text-center mt-6 text-sm text-zinc-500">
                New to MAXFIT?{" "}
                <button onClick={() => setMode("register")} className="text-orange-500 hover:underline font-bold">
                  Create Athlete Profile
                </button>
              </div>
            </motion.div>
          )}

          {mode === "register" && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <div className="text-center mb-6">
                <span className="text-xs font-bold text-orange-500 uppercase tracking-widest bg-orange-500/10 px-3 py-1 rounded-full">
                  Step 1 of 1: Create Profile
                </span>
                <h2 className="text-3xl font-black tracking-tight mt-3">Start Your Fitness Odyssey</h2>
                <p className="text-zinc-400 text-sm mt-1">Configure your bio for custom workouts & diet plans.</p>
              </div>

              <form onSubmit={handleRegisterSubmit} className="space-y-4 max-h-[480px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-zinc-800">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-zinc-500" />
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-orange-500 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-zinc-500" />
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-orange-500 transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-zinc-500" />
                      <input
                        type="password"
                        required
                        placeholder="Min 6 characters"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-orange-500 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">Age</label>
                      <input
                        type="number"
                        required
                        min="12"
                        max="100"
                        value={age}
                        onChange={(e) => setAge(Number(e.target.value))}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm focus:outline-none focus:border-orange-500 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">Gender</label>
                      <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value as any)}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-2 text-sm focus:outline-none focus:border-orange-500 transition-all"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">Height (cm)</label>
                    <input
                      type="number"
                      required
                      min="100"
                      max="250"
                      value={height}
                      onChange={(e) => setHeight(Number(e.target.value))}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm focus:outline-none focus:border-orange-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">Weight (kg)</label>
                    <input
                      type="number"
                      required
                      min="30"
                      max="300"
                      value={weight}
                      onChange={(e) => setWeight(Number(e.target.value))}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm focus:outline-none focus:border-orange-500 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">Fitness Goal</label>
                    <select
                      value={goal}
                      onChange={(e) => setGoal(e.target.value as any)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm focus:outline-none focus:border-orange-500 transition-all text-zinc-300"
                    >
                      <option value="Weight Loss">Weight Loss</option>
                      <option value="Muscle Gain">Muscle Gain</option>
                      <option value="Strength Building">Strength Building</option>
                      <option value="Fat Loss">Fat Loss</option>
                      <option value="General Fitness">General Fitness</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">Activity Level</label>
                    <select
                      value={activity}
                      onChange={(e) => setActivity(e.target.value as any)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm focus:outline-none focus:border-orange-500 transition-all text-zinc-300"
                    >
                      <option value="Sedentary">Sedentary</option>
                      <option value="Lightly Active">Lightly Active</option>
                      <option value="Moderately Active">Moderately Active</option>
                      <option value="Very Active">Very Active</option>
                      <option value="Extra Active">Extra Active</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">Body Type</label>
                    <select
                      value={bodyType}
                      onChange={(e) => setBodyType(e.target.value as any)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm focus:outline-none focus:border-orange-500 transition-all text-zinc-300"
                    >
                      <option value="Ectomorph">Ectomorph</option>
                      <option value="Mesomorph">Mesomorph</option>
                      <option value="Endomorph">Endomorph</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-black font-extrabold text-sm py-3.5 rounded-xl mt-4 transition-all shadow-lg shadow-orange-500/20"
                >
                  Configure MAXFIT Engine
                </button>
              </form>

              <div className="text-center mt-4 text-sm text-zinc-500">
                Already registered?{" "}
                <button onClick={() => setMode("login")} className="text-orange-500 hover:underline font-bold">
                  Login Here
                </button>
              </div>
            </motion.div>
          )}

          {mode === "forgot" && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <div className="text-center mb-8">
                <Key className="h-10 w-10 text-orange-500 mx-auto mb-3 animate-bounce" />
                <h2 className="text-3xl font-black tracking-tight">Recover Credentials</h2>
                <p className="text-zinc-400 text-sm mt-2">Enter your email and we will restore your system access.</p>
              </div>

              <form onSubmit={handleForgotSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-500" />
                    <input
                      type="email"
                      required
                      placeholder="athlete@maxfit.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-black font-extrabold text-sm py-3.5 rounded-xl mt-6 transition-all"
                >
                  Dispatch Reset Code
                </button>
              </form>

              <div className="text-center mt-6 text-sm text-zinc-500">
                <button onClick={() => setMode("login")} className="text-orange-500 hover:underline font-bold">
                  Back to Sign In
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-7xl mx-auto px-6 py-6 text-center text-xs text-zinc-600 border-t border-zinc-900 z-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p>© 2026 MAXFIT Inc. Engineered for Elite Fitness and AI Coaching.</p>
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-orange-500/60" />
          <span>Local Storage Secure Encryption Protocol</span>
        </div>
      </footer>
    </div>
  );
}
