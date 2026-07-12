/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Users, 
  Settings, 
  Plus, 
  Activity, 
  Send, 
  Server, 
  Trash2, 
  Bell, 
  TrendingUp, 
  Key, 
  FileText,
  ShieldCheck,
  Check
} from "lucide-react";
import { UserProfile, Exercise } from "../types";
import { WEEKLY_WORKOUTS } from "../data";

export default function AdminView() {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [selectedDay, setSelectedDay] = useState("Monday");
  const [exName, setExName] = useState("");
  const [exTarget, setExTarget] = useState("");
  const [exSets, setExSets] = useState(3);
  const [exReps, setExReps] = useState("12");
  const [exRest, setExRest] = useState(60);
  const [exDiff, setExDiff] = useState<"Beginner" | "Intermediate" | "Advanced">("Beginner");
  const [exBurn, setExBurn] = useState(100);

  // Broadcaster
  const [broadcastTitle, setBroadcastTitle] = useState("");
  const [broadcastMsg, setBroadcastMsg] = useState("");

  const [logs, setLogs] = useState<{ id: string; event: string; type: string; stamp: string }[]>([]);
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    // Collect active user from localStorage and register default
    const saved = localStorage.getItem("maxfit_user");
    const activeUsersList: UserProfile[] = [];
    if (saved) {
      activeUsersList.push(JSON.parse(saved));
    } else {
      activeUsersList.push({
        name: "John Doe (Demo Athlete)",
        age: 28,
        gender: "Male",
        height: 182,
        weight: 84,
        fitnessGoal: "Muscle Gain",
        activityLevel: "Moderately Active",
        bodyType: "Mesomorph"
      });
    }
    setUsers(activeUsersList);

    // Initial system logs
    setLogs([
      { id: "1", event: "MAXFIT Core Server Initialized", type: "system", stamp: "02:53:48" },
      { id: "2", event: "Express router listening on container port 3000", type: "network", stamp: "02:53:49" },
      { id: "3", event: "Google Gemini 3.5 Flash connection established", type: "ai", stamp: "02:53:50" },
      { id: "4", event: "Active Athlete bio indicators synchronized with local storage", type: "database", stamp: "02:54:12" }
    ]);
  }, []);

  const handleAddExercise = (e: React.FormEvent) => {
    e.preventDefault();
    if (!exName || !exTarget) {
      triggerNotification("Please fill in exercise description.");
      return;
    }

    const newEx: Exercise = {
      name: exName,
      target: exTarget,
      sets: exSets,
      reps: exReps,
      restSeconds: exRest,
      difficulty: exDiff,
      caloriesBurned: exBurn
    };

    // Append to local storage list of added exercises so WorkoutPlanner can pull it!
    const savedAdditions = localStorage.getItem("maxfit_custom_exercises") || "[]";
    const parsed = JSON.parse(savedAdditions);
    const updated = [...parsed, { day: selectedDay, exercise: newEx }];
    localStorage.setItem("maxfit_custom_exercises", JSON.stringify(updated));

    // Append to current WEEKLY_WORKOUTS session model
    const dayRoutine = WEEKLY_WORKOUTS.find(w => w.day === selectedDay);
    if (dayRoutine) {
      dayRoutine.exercises.push(newEx);
    }

    // Add log
    appendSystemLog(`Injected new exercise: ${exName} for ${selectedDay} routine`, "database");

    // Reset Form
    setExName("");
    setExTarget("");
    setExSets(3);
    setExReps("12");
    setExRest(60);
    setExDiff("Beginner");
    setExBurn(100);

    triggerNotification(`Added ${exName} successfully to database schedule!`);
  };

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastTitle || !broadcastMsg) return;

    // Trigger Notification if browser supports it
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification(broadcastTitle, {
        body: broadcastMsg,
        icon: "/favicon.ico"
      });
    }

    // Add push notification logs
    appendSystemLog(`Global notification dispatched: "${broadcastTitle}"`, "push");

    setBroadcastTitle("");
    setBroadcastMsg("");
    triggerNotification("Announcement broadcast completed successfully!");
  };

  const appendSystemLog = (event: string, type: string) => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setLogs(prev => [
      { id: Date.now().toString(), event, type, stamp: time },
      ...prev
    ]);
  };

  const clearDatabaseLogs = () => {
    localStorage.removeItem("maxfit_meals");
    localStorage.removeItem("maxfit_chat");
    localStorage.removeItem("maxfit_custom_exercises");
    localStorage.removeItem("maxfit_hourly_water");
    appendSystemLog("Database records and logs wiped clean.", "system");
    triggerNotification("All user logged metrics cleared. System reset.");
  };

  const triggerNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className="space-y-6 pb-12 text-white font-sans">
      
      {/* Notifications banner */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 bg-orange-500 text-black px-6 py-3.5 rounded-xl font-extrabold shadow-xl flex items-center gap-2">
          <Check className="h-4.5 w-4.5 stroke-[3]" />
          <span>{notification}</span>
        </div>
      )}

      {/* Header */}
      <div>
        <h1 className="text-3xl font-black tracking-tight">ADMIN CONTROL PANEL</h1>
        <p className="text-sm text-zinc-400">Core system variables management, exercise database injector, server logs, and message broadcasters.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* User management and Server Logs */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Active User Logs */}
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 relative overflow-hidden">
            <h3 className="text-lg font-black tracking-tight mb-4 flex items-center gap-2">
              <Users className="h-5 w-5 text-orange-500" /> Managed Athletes
            </h3>

            <div className="space-y-3">
              {users.map((u, idx) => (
                <div key={idx} className="bg-zinc-900/40 p-4 border border-zinc-900 rounded-xl space-y-2">
                  <div className="flex justify-between items-center border-b border-zinc-850 pb-2">
                    <span className="text-sm font-black text-white">{u.name}</span>
                    <span className="text-[9px] text-orange-400 bg-orange-500/10 border border-orange-500/20 px-2 py-0.5 rounded-full font-bold uppercase">
                      Athlete
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[10px] text-zinc-400 font-medium">
                    <div>Age: <span className="text-white font-extrabold">{u.age}</span></div>
                    <div>Goal: <span className="text-white font-extrabold">{u.fitnessGoal}</span></div>
                    <div>Weight: <span className="text-white font-extrabold">{u.weight}kg</span></div>
                    <div>Type: <span className="text-white font-extrabold">{u.bodyType}</span></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Server Operations Logs */}
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-black tracking-tight flex items-center gap-2">
                <Server className="h-5 w-5 text-orange-500" /> Server Logs
              </h3>
              <span className="text-[10px] font-mono text-zinc-500 uppercase">Live Shell Stream</span>
            </div>

            <div className="bg-black/80 border border-zinc-900 rounded-xl p-4 font-mono text-[10px] space-y-2 max-h-[180px] overflow-y-auto scrollbar-thin scrollbar-thumb-zinc-900 text-zinc-400">
              {logs.map((log) => (
                <div key={log.id} className="flex gap-2">
                  <span className="text-zinc-600">[{log.stamp}]</span>
                  <span className={`font-bold ${
                    log.type === "system" ? "text-indigo-400" :
                    log.type === "ai" ? "text-orange-400 animate-pulse" :
                    log.type === "push" ? "text-sky-400" : "text-emerald-500"
                  }`}>
                    {log.type.toUpperCase()}:
                  </span>
                  <span>{log.event}</span>
                </div>
              ))}
            </div>

            <button
              onClick={clearDatabaseLogs}
              className="w-full bg-zinc-900 hover:bg-rose-500/10 border border-zinc-800 hover:border-rose-500/20 text-zinc-500 hover:text-rose-400 text-xs font-bold py-2.5 rounded-xl mt-4 transition-all flex items-center justify-center gap-1.5"
            >
              <Trash2 className="h-4 w-4" /> Reset DB Logs
            </button>
          </div>

        </div>

        {/* Workout Database Injector */}
        <div className="lg:col-span-2 bg-zinc-950 border border-zinc-900 rounded-2xl p-6 h-fit">
          <h3 className="text-lg font-black tracking-tight mb-4 flex items-center gap-2 border-b border-zinc-900 pb-4">
            <Plus className="h-5.5 w-5.5 text-orange-500" /> Inject Exercise Into Routine Database
          </h3>

          <form onSubmit={handleAddExercise} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1.5">Target Routine Day</label>
                <select
                  value={selectedDay}
                  onChange={(e) => setSelectedDay(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-xs focus:outline-none focus:border-orange-500 text-zinc-300"
                >
                  <option value="Monday">Monday (Chest + Triceps)</option>
                  <option value="Tuesday">Tuesday (Back + Biceps)</option>
                  <option value="Wednesday">Wednesday (Leg Day)</option>
                  <option value="Thursday">Thursday (Shoulders)</option>
                  <option value="Friday">Friday (Chest + Back)</option>
                  <option value="Saturday">Saturday (Full Body + Cardio)</option>
                  <option value="Sunday">Sunday (Yoga + Stretching)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1.5">Exercise Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Decline Hammer Press"
                  value={exName}
                  onChange={(e) => setExName(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-xs focus:outline-none focus:border-orange-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1.5">Target Muscle Group</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Lower Chest"
                  value={exTarget}
                  onChange={(e) => setExTarget(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-xs focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1.5">Sets</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={exSets}
                    onChange={(e) => setExSets(Number(e.target.value))}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-xs focus:outline-none focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1.5">Reps</label>
                  <input
                    type="text"
                    value={exReps}
                    onChange={(e) => setExReps(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-xs focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1.5">Rest Duration (Seconds)</label>
                <input
                  type="number"
                  min="0"
                  max="300"
                  value={exRest}
                  onChange={(e) => setExRest(Number(e.target.value))}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-xs focus:outline-none focus:border-orange-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1.5">Difficulty level</label>
                <select
                  value={exDiff}
                  onChange={(e) => setExDiff(e.target.value as any)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-xs focus:outline-none focus:border-orange-500 text-zinc-300"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1.5">Estimated Calorie Burn (kcal)</label>
                <input
                  type="number"
                  min="1"
                  max="1000"
                  value={exBurn}
                  onChange={(e) => setExBurn(Number(e.target.value))}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-xs focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-black font-extrabold text-xs py-3 rounded-xl transition-all"
                >
                  Confirm SQL Inject
                </button>
              </div>
            </div>
          </form>

          {/* Announcement broadcaster */}
          <div className="mt-8 border-t border-zinc-900 pt-6">
            <h3 className="text-base font-black tracking-tight mb-4 flex items-center gap-2">
              <Bell className="h-5 w-5 text-orange-500" /> Global Push Announcement Broadcaster
            </h3>

            <form onSubmit={handleBroadcast} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Notification Header (e.g. MAXFIT Maintenance)"
                  value={broadcastTitle}
                  onChange={(e) => setBroadcastTitle(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-xs focus:outline-none focus:border-orange-500"
                />
                <input
                  type="text"
                  required
                  placeholder="Notification Message body"
                  value={broadcastMsg}
                  onChange={(e) => setBroadcastMsg(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-xs focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="flex flex-col justify-between gap-3">
                <p className="text-[11px] text-zinc-500 leading-normal">
                  Dispatches a live browser notification to all active browser instances immediately. Useful for testing push mechanisms.
                </p>
                <button
                  type="submit"
                  className="bg-zinc-900 hover:bg-orange-500/10 border border-zinc-800 hover:border-orange-500/20 text-orange-400 text-xs font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-1.5"
                >
                  <Send className="h-4 w-4" /> Send Global Broadcast
                </button>
              </div>
            </form>
          </div>

        </div>

      </div>

    </div>
  );
}
