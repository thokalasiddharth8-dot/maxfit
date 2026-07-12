/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface UserProfile {
  name: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  height: number; // in cm
  weight: number; // in kg
  fitnessGoal: "Weight Loss" | "Muscle Gain" | "Strength Building" | "Fat Loss" | "General Fitness";
  activityLevel: "Sedentary" | "Lightly Active" | "Moderately Active" | "Very Active" | "Extra Active";
  bodyType: "Ectomorph" | "Mesomorph" | "Endomorph";
}

export interface Exercise {
  name: string;
  target: string;
  sets: number;
  reps: string;
  restSeconds: number;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  caloriesBurned: number;
}

export interface DailyWorkout {
  day: string;
  focus: string;
  exercises: Exercise[];
}

export interface Meal {
  id: string;
  type: "Breakfast" | "Lunch" | "Dinner" | "Snack";
  name: string;
  calories: number;
  protein: number; // in g
  carbs: number; // in g
  fat: number; // in g
  timestamp: string; // ISO string
}

export interface WaterLog {
  time: string; // "HH:MM AM/PM" or timestamp
  amount: number; // in ml
}

export interface AlarmSettings {
  wakeUpTime: string; // "HH:MM"
  sleepTime: string; // "HH:MM"
  enabled: boolean;
}

export interface StepsLog {
  date: string; // "YYYY-MM-DD"
  steps: number;
  distance: number; // in km
  caloriesBurned: number;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "coach";
  text: string;
  timestamp: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}
