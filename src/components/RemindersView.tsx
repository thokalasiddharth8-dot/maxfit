/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Bell, 
  Droplet, 
  Clock, 
  Moon, 
  Sun, 
  Plus, 
  Volume2, 
  Compass, 
  Check, 
  AlertCircle 
} from "lucide-react";
import { AlarmSettings } from "../types";

export default function RemindersView() {
  const [waterGoal, setWaterGoal] = useState<number>(4); // in Liters
  const [wakeAlarm, setWakeAlarm] = useState<AlarmSettings>({ wakeUpTime: "05:30", sleepTime: "22:00", enabled: true });
  const [hourlyLogs, setHourlyLogs] = useState<{ id: string; time: string; amount: number; met: boolean }[]>([]);
  const [systemAlert, setSystemAlert] = useState<string | null>(null);

  // Load configuration
  useEffect(() => {
    const savedGoal = localStorage.getItem("maxfit_water_goal");
    if (savedGoal) setWaterGoal(Number(savedGoal));

    const savedAlarm = localStorage.getItem("maxfit_alarms");
    if (savedAlarm) setWakeAlarm(JSON.parse(savedAlarm));

    // Initialize hourly water target slots
    const slots = [
      { id: "1", time: "09:00 AM", amount: 250, met: true },
      { id: "2", time: "10:00 AM", amount: 250, met: true },
      { id: "3", time: "11:00 AM", amount: 250, met: false },
      { id: "4", time: "12:00 PM", amount: 250, met: false },
      { id: "5", time: "01:00 PM", amount: 250, met: false },
      { id: "6", time: "02:00 PM", amount: 250, met: false },
      { id: "7", time: "03:00 PM", amount: 250, met: false },
      { id: "8", time: "04:00 PM", amount: 250, met: false },
      { id: "9", time: "05:00 PM", amount: 250, met: false },
      { id: "10", time: "06:00 PM", amount: 250, met: false },
      { id: "11", time: "07:00 PM", amount: 250, met: false },
      { id: "12", time: "08:00 PM", amount: 250, met: false },
      { id: "13", time: "09:00 PM", amount: 250, met: false },
      { id: "14", time: "10:00 PM", amount: 250, met: false }
    ];
    
    const savedLogs = localStorage.getItem("maxfit_hourly_water");
    if (savedLogs) {
      setHourlyLogs(JSON.parse(savedLogs));
    } else {
      setHourlyLogs(slots);
      localStorage.setItem("maxfit_hourly_water", JSON.stringify(slots));
    }
  }, []);

  const handleUpdateGoal = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("maxfit_water_goal", String(waterGoal));
    triggerSystemAlert(`Daily water intake goal updated to ${waterGoal} Liters!`);
  };

  const handleSaveAlarms = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("maxfit_alarms", JSON.stringify(wakeAlarm));
    triggerSystemAlert("Wake & sleep cycle alarms successfully scheduled!");
  };

  const toggleHourlyMet = (id: string) => {
    const updated = hourlyLogs.map(l => {
      if (l.id === id) {
        const nextMet = !l.met;
        if (nextMet) {
          // Play simulated push notification sounds or show alert
          triggerSystemAlert(`Hydration target met for ${l.time}! +250ml logged.`);
        }
        return { ...l, met: nextMet };
      }
      return l;
    });
    setHourlyLogs(updated);
    localStorage.setItem("maxfit_hourly_water", JSON.stringify(updated));
  };

  const requestPushPermission = () => {
    if ("Notification" in window) {
      Notification.requestPermission().then(permission => {
        if (permission === "granted") {
          triggerSystemAlert("Browser push notifications activated for hourly hydrations!");
          // Trigger a sample immediate notification
          new Notification("MAXFIT Reminder", {
            body: "Hydration Check: Time to drink 250ml of cold water!",
            icon: "/favicon.ico"
          });
        } else {
          triggerSystemAlert("Notification permission blocked or dismissed.");
        }
      });
    } else {
      triggerSystemAlert("Your browser does not support push notifications. Simulating alerts instead.");
    }
  };

  const triggerSystemAlert = (msg: string) => {
    setSystemAlert(msg);
    setTimeout(() => setSystemAlert(null), 3500);
  };

  // Met count for statistics
  const completedSlots = hourlyLogs.filter(l => l.met).length;
  const totalSlots = hourlyLogs.length;
  const hydratedMls = completedSlots * 250;
  const progressPercent = Math.min(100, Math.round((hydratedMls / (waterGoal * 1000)) * 100));

  return (
    <div className="space-y-6 pb-12 text-white font-sans">
      
      {/* Alert Banner */}
      {systemAlert && (
        <div className="fixed top-6 right-6 z-50 bg-orange-500 text-black px-6 py-4 rounded-xl font-extrabold shadow-2xl flex items-center gap-2 border border-black/10">
          <Bell className="h-5 w-5 animate-bounce" />
          <span>{systemAlert}</span>
        </div>
      )}

      {/* Header */}
      <div>
        <h1 className="text-3xl font-black tracking-tight">REMINDERS & SCHEDULERS</h1>
        <p className="text-sm text-zinc-400">Configure daily wake-sleep biological clocks, set hydration goals, and test push notifications.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Wake-Up & Sleep Alarm System */}
        <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 h-fit">
          <h3 className="text-lg font-black tracking-tight mb-4 flex items-center gap-2">
            <Clock className="h-5 w-5 text-orange-500" /> Bio Cycle Alarm
          </h3>

          <form onSubmit={handleSaveAlarms} className="space-y-4">
            <div className="space-y-3.5 bg-zinc-900/40 p-4 border border-zinc-900 rounded-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sun className="h-5 w-5 text-amber-400" />
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Wake-Up Time</span>
                </div>
                <input
                  type="time"
                  value={wakeAlarm.wakeUpTime}
                  onChange={(e) => setWakeAlarm({ ...wakeAlarm, wakeUpTime: e.target.value })}
                  className="bg-zinc-950 border border-zinc-800 rounded-lg p-1.5 text-xs text-zinc-300 focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="flex items-center justify-between border-t border-zinc-850 pt-3.5">
                <div className="flex items-center gap-2">
                  <Moon className="h-5 w-5 text-indigo-400" />
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Sleep Goal Time</span>
                </div>
                <input
                  type="time"
                  value={wakeAlarm.sleepTime}
                  onChange={(e) => setWakeAlarm({ ...wakeAlarm, sleepTime: e.target.value })}
                  className="bg-zinc-950 border border-zinc-800 rounded-lg p-1.5 text-xs text-zinc-300 focus:outline-none focus:border-orange-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-between py-2">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">Enable Reminders</span>
              <button
                type="button"
                onClick={() => setWakeAlarm({ ...wakeAlarm, enabled: !wakeAlarm.enabled })}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                  wakeAlarm.enabled ? "bg-orange-500" : "bg-zinc-800"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    wakeAlarm.enabled ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-black font-extrabold text-xs py-3 rounded-xl transition-all"
            >
              Update Bio Clocks
            </button>
          </form>

          <div className="mt-5 p-4 bg-zinc-900/30 border border-zinc-900 rounded-xl flex gap-2 text-xs text-zinc-500">
            <AlertCircle className="h-4.5 w-4.5 text-orange-400 shrink-0 mt-0.5" />
            <p>A sleep target of 10:00 PM and wake up at 5:30 AM optimizes growth hormone secretions and muscle tissues repair.</p>
          </div>
        </div>

        {/* Hourly Hydration Reminder List */}
        <div className="lg:col-span-2 bg-zinc-950 border border-zinc-900 rounded-2xl p-6">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-zinc-900 pb-4 mb-4 gap-3">
            <div>
              <h3 className="text-lg font-black tracking-tight flex items-center gap-2">
                <Droplet className="h-5 w-5 text-sky-400" /> Hourly Hydration Reminder
              </h3>
              <p className="text-xs text-zinc-500">Every 1 hour, drink 250ml of water to complete your {waterGoal}L target</p>
            </div>

            {/* Test notifications */}
            <button
              onClick={requestPushPermission}
              className="bg-zinc-900 hover:bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs px-4 py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 self-start md:self-auto"
            >
              <Bell className="h-4 w-4" />
              <span>Enable Push Alerts</span>
            </button>
          </div>

          {/* Goal update slider form */}
          <form onSubmit={handleUpdateGoal} className="bg-zinc-900/40 p-4 border border-zinc-900 rounded-xl mb-5 flex items-center justify-between flex-wrap gap-4">
            <div className="space-y-1">
              <span className="block text-[10px] uppercase font-black text-zinc-500">Water Goal Tracker</span>
              <span className="text-sm font-extrabold text-white">{waterGoal} Liters Daily Goal</span>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="2.5"
                max="8"
                step="0.5"
                value={waterGoal}
                onChange={(e) => setWaterGoal(Number(e.target.value))}
                className="accent-orange-500 cursor-pointer w-32 h-1.5"
              />
              <button
                type="submit"
                className="bg-zinc-950 hover:bg-orange-500 hover:text-black border border-zinc-800 text-[10px] font-bold uppercase py-1.5 px-3 rounded-lg transition-all"
              >
                Set Goal
              </button>
            </div>
          </form>

          {/* Real progress meter */}
          <div className="bg-zinc-900/20 p-4 rounded-xl border border-zinc-900 mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-zinc-400 font-bold uppercase">Today's Reminders Hydration Balance</p>
              <p className="text-xl font-black text-white mt-1">
                {hydratedMls.toLocaleString()}ml <span className="text-xs text-zinc-500">/ {waterGoal * 1000}ml ({progressPercent}%)</span>
              </p>
            </div>
            <div className="w-24 bg-zinc-950 rounded-full h-3 overflow-hidden">
              <div className="bg-sky-500 h-full rounded-full transition-all" style={{ width: `${progressPercent}%` }} />
            </div>
          </div>

          {/* List of hourly checklist items */}
          <div className="space-y-2 max-h-[250px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-zinc-900">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {hourlyLogs.map((log) => (
                <div 
                  key={log.id}
                  onClick={() => toggleHourlyMet(log.id)}
                  className={`p-3 border rounded-xl flex items-center justify-between cursor-pointer select-none transition-all ${
                    log.met 
                      ? "bg-sky-500/5 border-sky-500/20 text-sky-400" 
                      : "bg-zinc-950 border-zinc-900 text-zinc-400 hover:border-zinc-850"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded flex items-center justify-center border text-[9px] font-black ${
                      log.met ? "bg-sky-500 border-sky-400 text-white" : "border-zinc-800"
                    }`}>
                      {log.met && "✔"}
                    </div>
                    <span className="text-xs font-bold">{log.time}</span>
                  </div>
                  <span className="text-[10px] opacity-80 font-mono">Drink {log.amount}ml</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
