/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Dumbbell, 
  LayoutDashboard, 
  CalendarRange, 
  UtensilsCrossed, 
  Calculator, 
  BrainCircuit, 
  Bell, 
  Settings, 
  User, 
  LogOut,
  Menu,
  X,
  Target
} from "lucide-react";
import { UserProfile, StepsLog } from "./types";
import AuthView from "./components/AuthView";
import DashboardView from "./components/DashboardView";
import WorkoutPlannerView from "./components/WorkoutPlannerView";
import DietView from "./components/DietView";
import CalculatorView from "./components/CalculatorView";
import CoachView from "./components/CoachView";
import RemindersView from "./components/RemindersView";
import AdminView from "./components/AdminView";
import ProfileView from "./components/ProfileView";

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Today's reactive metrics state synchronized in App level
  const [stepsLog, setStepsLog] = useState<StepsLog>({
    date: new Date().toISOString().split("T")[0],
    steps: 5420,
    distance: 4.22,
    caloriesBurned: 216
  });
  const [waterIntake, setWaterIntake] = useState<number>(1250); // in ml
  const [caloriesBurned, setCaloriesBurned] = useState<number>(320); // active burn

  // Check login status on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("maxfit_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    const savedSteps = localStorage.getItem("maxfit_today_steps");
    if (savedSteps) {
      setStepsLog(JSON.parse(savedSteps));
    }

    const savedWater = localStorage.getItem("maxfit_today_water");
    if (savedWater) {
      setWaterIntake(Number(savedWater));
    }

    const savedCal = localStorage.getItem("maxfit_today_calories");
    if (savedCal) {
      setCaloriesBurned(Number(savedCal));
    }
  }, []);

  const handleLogin = (profile: UserProfile) => {
    setUser(profile);
    localStorage.setItem("maxfit_user", JSON.stringify(profile));
  };

  const handleUpdateUser = (profile: UserProfile) => {
    setUser(profile);
    localStorage.setItem("maxfit_user", JSON.stringify(profile));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("maxfit_user");
    setActiveTab("dashboard");
  };

  const handleUpdateSteps = (newSteps: number) => {
    setStepsLog(prev => {
      const updatedSteps = prev.steps + newSteps;
      const updatedDist = parseFloat(((updatedSteps * 0.78) / 1000).toFixed(2));
      const updatedBurn = Math.round(updatedSteps * 0.04);
      const nextLog = {
        ...prev,
        steps: updatedSteps,
        distance: updatedDist,
        caloriesBurned: updatedBurn
      };
      localStorage.setItem("maxfit_today_steps", JSON.stringify(nextLog));
      return nextLog;
    });
  };

  const handleUpdateWater = (ml: number) => {
    setWaterIntake(prev => {
      const next = prev + ml;
      localStorage.setItem("maxfit_today_water", String(next));
      return next;
    });
  };

  const handleUpdateCalories = (kcal: number) => {
    setCaloriesBurned(prev => {
      const next = prev + kcal;
      localStorage.setItem("maxfit_today_calories", String(next));
      return next;
    });
  };

  // Nav menu items
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "workouts", label: "Workout Planner", icon: CalendarRange },
    { id: "diet", label: "Diet & Macros", icon: UtensilsCrossed },
    { id: "calculator", label: "Body Calculator", icon: Calculator },
    { id: "coach", label: "AI Coach", icon: BrainCircuit },
    { id: "reminders", label: "Alarms & Alerters", icon: Bell },
    { id: "admin", label: "Admin Console", icon: Settings },
    { id: "profile", label: "Athlete Profile", icon: User }
  ];

  if (!user) {
    return <AuthView onLogin={handleLogin} />;
  }

  const renderActiveView = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <DashboardView 
            user={user}
            stepsLog={stepsLog}
            onUpdateSteps={handleUpdateSteps}
            waterIntake={waterIntake}
            onUpdateWater={handleUpdateWater}
            caloriesBurned={caloriesBurned}
            onUpdateCalories={handleUpdateCalories}
          />
        );
      case "workouts":
        return <WorkoutPlannerView user={user} />;
      case "diet":
        return <DietView user={user} />;
      case "calculator":
        return <CalculatorView />;
      case "coach":
        return <CoachView user={user} />;
      case "reminders":
        return <RemindersView />;
      case "admin":
        return <AdminView />;
      case "profile":
        return <ProfileView user={user} onUpdateUser={handleUpdateUser} onLogout={handleLogout} />;
      default:
        return <DashboardView user={user} stepsLog={stepsLog} onUpdateSteps={handleUpdateSteps} waterIntake={waterIntake} onUpdateWater={handleUpdateWater} caloriesBurned={caloriesBurned} onUpdateCalories={handleUpdateCalories} />;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col md:flex-row relative font-sans">
      
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-zinc-950 border-r border-zinc-900 justify-between p-6 shrink-0 z-20">
        <div className="space-y-8">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Dumbbell className="h-7 w-7 text-orange-500 animate-pulse" />
            <span className="text-xl font-black tracking-wider text-white">
              MAX<span className="text-orange-500">FIT</span>
            </span>
          </div>

          {/* Nav Items */}
          <nav className="space-y-1.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all border ${
                    activeTab === item.id
                      ? "bg-orange-500 text-black border-orange-400 shadow-lg shadow-orange-500/10"
                      : "text-zinc-400 border-transparent hover:border-zinc-900 hover:text-white hover:bg-zinc-900/30"
                  }`}
                >
                  <Icon className="h-4.5 w-4.5 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* User profile footer */}
        <div className="border-t border-zinc-900 pt-5 space-y-3.5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500/10 border border-orange-500/20 text-orange-500 font-extrabold text-sm rounded-xl flex items-center justify-center">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="truncate max-w-[140px]">
              <p className="text-xs font-black text-white truncate">{user.name}</p>
              <p className="text-[10px] text-zinc-500 font-bold truncate uppercase">{user.fitnessGoal}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full text-zinc-500 hover:text-rose-500 text-xs font-bold uppercase tracking-wider py-2 rounded-xl flex items-center justify-center gap-1.5 hover:bg-rose-500/5 transition-all"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout session</span>
          </button>
        </div>
      </aside>

      {/* Mobile Header Menu Bar */}
      <div className="md:hidden flex items-center justify-between bg-zinc-950 border-b border-zinc-900 p-4 z-30 sticky top-0">
        <div className="flex items-center gap-2">
          <Dumbbell className="h-6 w-6 text-orange-500" />
          <span className="text-lg font-black tracking-wider text-white">
            MAX<span className="text-orange-500">FIT</span>
          </span>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="text-zinc-400 hover:text-white p-1"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer Navigation overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-black/90 backdrop-blur-sm z-40 pt-16 px-6 flex flex-col justify-between pb-10">
          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all border ${
                    activeTab === item.id
                      ? "bg-orange-500 text-black border-orange-400"
                      : "text-zinc-400 border-transparent bg-zinc-900/40"
                  }`}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
          <button
            onClick={() => {
              handleLogout();
              setMobileMenuOpen(false);
            }}
            className="w-full bg-zinc-950 border border-zinc-900 hover:border-rose-500/20 text-zinc-500 hover:text-rose-400 text-xs font-bold uppercase py-3 rounded-xl flex items-center justify-center gap-1.5"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout session</span>
          </button>
        </div>
      )}

      {/* Main Viewport Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        {renderActiveView()}
      </main>

    </div>
  );
}
