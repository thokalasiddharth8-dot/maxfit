/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DailyWorkout, Exercise } from "./types";

export const WEEKLY_WORKOUTS: DailyWorkout[] = [
  {
    day: "Monday",
    focus: "Chest + Triceps",
    exercises: [
      { name: "Bench Press", target: "Chest", sets: 4, reps: "10", restSeconds: 90, difficulty: "Intermediate", caloriesBurned: 240 },
      { name: "Incline Dumbbell Press", target: "Chest", sets: 3, reps: "12", restSeconds: 75, difficulty: "Intermediate", caloriesBurned: 180 },
      { name: "Tricep Pushdowns", target: "Triceps", sets: 3, reps: "15", restSeconds: 60, difficulty: "Beginner", caloriesBurned: 100 },
      { name: "Skull Crushers", target: "Triceps", sets: 3, reps: "10", restSeconds: 90, difficulty: "Intermediate", caloriesBurned: 120 }
    ]
  },
  {
    day: "Tuesday",
    focus: "Back + Biceps",
    exercises: [
      { name: "Pull-ups", target: "Back", sets: 4, reps: "8-10", restSeconds: 90, difficulty: "Intermediate", caloriesBurned: 200 },
      { name: "Bent-Over Barbell Rows", target: "Back", sets: 4, reps: "10", restSeconds: 90, difficulty: "Intermediate", caloriesBurned: 220 },
      { name: "Barbell Curls", target: "Biceps", sets: 3, reps: "12", restSeconds: 60, difficulty: "Beginner", caloriesBurned: 110 },
      { name: "Incline Hammer Curls", target: "Biceps", sets: 3, reps: "12", restSeconds: 60, difficulty: "Beginner", caloriesBurned: 90 }
    ]
  },
  {
    day: "Wednesday",
    focus: "Leg Day",
    exercises: [
      { name: "Barbell Squats", target: "Legs (Quads/Glutes)", sets: 4, reps: "10", restSeconds: 120, difficulty: "Advanced", caloriesBurned: 300 },
      { name: "Romanian Deadlifts", target: "Legs (Hamstrings/Glutes)", sets: 4, reps: "10", restSeconds: 90, difficulty: "Intermediate", caloriesBurned: 240 },
      { name: "Leg Extensions", target: "Legs (Quads)", sets: 3, reps: "15", restSeconds: 60, difficulty: "Beginner", caloriesBurned: 100 },
      { name: "Standing Calf Raises", target: "Legs (Calves)", sets: 4, reps: "15", restSeconds: 45, difficulty: "Beginner", caloriesBurned: 80 }
    ]
  },
  {
    day: "Thursday",
    focus: "Shoulders",
    exercises: [
      { name: "Overhead Barbell Press", target: "Shoulders", sets: 4, reps: "8", restSeconds: 90, difficulty: "Advanced", caloriesBurned: 200 },
      { name: "Dumbbell Lateral Raises", target: "Shoulders", sets: 4, reps: "15", restSeconds: 60, difficulty: "Beginner", caloriesBurned: 95 },
      { name: "Rear Delt Flyes", target: "Shoulders", sets: 3, reps: "12", restSeconds: 60, difficulty: "Beginner", caloriesBurned: 80 },
      { name: "Cable Face Pulls", target: "Shoulders", sets: 3, reps: "15", restSeconds: 60, difficulty: "Beginner", caloriesBurned: 85 }
    ]
  },
  {
    day: "Friday",
    focus: "Chest + Back",
    exercises: [
      { name: "Dumbbell Bench Press", target: "Chest", sets: 4, reps: "10", restSeconds: 90, difficulty: "Intermediate", caloriesBurned: 210 },
      { name: "One-Arm Dumbbell Row", target: "Back", sets: 4, reps: "10", restSeconds: 90, difficulty: "Intermediate", caloriesBurned: 200 },
      { name: "Incline Dumbbell Flyes", target: "Chest", sets: 3, reps: "12", restSeconds: 75, difficulty: "Beginner", caloriesBurned: 110 },
      { name: "Lat Pulldowns", target: "Back", sets: 4, reps: "10", restSeconds: 90, difficulty: "Beginner", caloriesBurned: 180 }
    ]
  },
  {
    day: "Saturday",
    focus: "Full Body + Cardio",
    exercises: [
      { name: "Kettlebell Swings", target: "Full Body", sets: 3, reps: "15", restSeconds: 60, difficulty: "Intermediate", caloriesBurned: 150 },
      { name: "Dumbbell Thrusters", target: "Full Body", sets: 3, reps: "12", restSeconds: 90, difficulty: "Advanced", caloriesBurned: 200 },
      { name: "Burpees", target: "Full Body", sets: 3, reps: "10", restSeconds: 60, difficulty: "Intermediate", caloriesBurned: 120 },
      { name: "Treadmill Interval HIIT", target: "Cardio", sets: 1, reps: "15 mins", restSeconds: 0, difficulty: "Advanced", caloriesBurned: 250 }
    ]
  },
  {
    day: "Sunday",
    focus: "Yoga + Stretching",
    exercises: [
      { name: "Sun Salutation Vinyasa", target: "Full Body", sets: 3, reps: "5 mins", restSeconds: 30, difficulty: "Beginner", caloriesBurned: 80 },
      { name: "Downward Facing Dog Hold", target: "Shoulders & Hamstrings", sets: 3, reps: "60s Hold", restSeconds: 30, difficulty: "Beginner", caloriesBurned: 40 },
      { name: "Cobra Pose Hold", target: "Lower Back & Core", sets: 3, reps: "45s Hold", restSeconds: 30, difficulty: "Beginner", caloriesBurned: 35 },
      { name: "Deep Seated Hamstring Stretch", target: "Hamstrings", sets: 2, reps: "60s Hold", restSeconds: 0, difficulty: "Beginner", caloriesBurned: 20 }
    ]
  }
];

export const WARMUP_ROUTINE = [
  { name: "Jumping Jacks", duration: 120, description: "Cardio & full body warmth" },
  { name: "High Knees", duration: 120, description: "Hip flexors & explosive activation" },
  { name: "Arm Circles", duration: 60, description: "Shoulder joint mobility" },
  { name: "Dynamic Stretching", duration: 120, description: "Hamstring sweeps & torso twists" },
  { name: "Light Jogging", duration: 120, description: "Gentle pulse raiser" }
];

export const MOTIVATIONAL_QUOTES = [
  "The only bad workout is the one that didn't happen.",
  "Your body can stand almost anything. It's your mind that you have to convince.",
  "Progress, not perfection. Every drop of sweat is a step closer to your goal.",
  "The pain you feel today will be the strength you feel tomorrow.",
  "Success isn't always about greatness. It's about consistency.",
  "Look in the mirror. That's your competition.",
  "MAXFIT isn't a destination. It is a lifelong pursuit of elite health."
];

export const GOALS_RECOMMENDATIONS: Record<string, {
  setsMultiplier: number;
  repsRange: string;
  intensityText: string;
  restText: string;
  description: string;
}> = {
  "Weight Loss": {
    setsMultiplier: 1,
    repsRange: "12-15 reps",
    intensityText: "Moderate (High pace, calorie burn)",
    restText: "45-60 seconds",
    description: "High volume, low rest to sustain a higher heart rate and burn peak body fat."
  },
  "Muscle Gain": {
    setsMultiplier: 1.2,
    repsRange: "8-12 reps",
    intensityText: "High (Near muscular failure / Hypertrophy)",
    restText: "90 seconds",
    description: "Perfect hypertrophy load with optimized sets to trigger maximum muscle fiber recruitment."
  },
  "Strength Building": {
    setsMultiplier: 1.3,
    repsRange: "4-6 reps",
    intensityText: "Maximum load (High intensity / Power)",
    restText: "120-180 seconds",
    description: "Heavy loads with longer rest periods for complete neural and mechanical energy recovery."
  },
  "Fat Loss": {
    setsMultiplier: 1,
    repsRange: "12-15 reps",
    intensityText: "Moderate-High (Active Recovery)",
    restText: "45-60 seconds",
    description: "Emphasize intense metabolic burnout & compound exercises to stimulate post-workout calorie burn."
  },
  "General Fitness": {
    setsMultiplier: 1,
    repsRange: "10-12 reps",
    intensityText: "Moderate (Steady focus)",
    restText: "60-75 seconds",
    description: "Balanced functional movement focusing on joint health, cardiovascular endurance, and body tone."
  }
};

// Default diet recommendation generator helper
export function generateDietRecommendation(
  weight: number,
  goal: string,
  bmi: number,
  bodyType: string
) {
  // Simple calorie baseline based on weight
  let targetCalories = Math.round(weight * 32);
  let proteinRatio = 2.0; // g/kg
  let fatRatio = 0.8; // g/kg
  
  if (goal === "Weight Loss" || goal === "Fat Loss") {
    targetCalories -= 450;
    proteinRatio = 2.2; // Keep muscle high while deficiting
  } else if (goal === "Muscle Gain") {
    targetCalories += 350;
    proteinRatio = 2.0;
  } else if (goal === "Strength Building") {
    targetCalories += 250;
    proteinRatio = 1.8;
  }
  
  if (bodyType === "Ectomorph") {
    targetCalories += 200; // Fast metabolism
  } else if (bodyType === "Endomorph") {
    targetCalories -= 150; // Slower metabolism
  }

  const proteinG = Math.round(weight * proteinRatio);
  const fatG = Math.round(weight * fatRatio);
  // Remaining calories go to carbs
  const proteinKcal = proteinG * 4;
  const fatKcal = fatG * 9;
  const carbKcal = targetCalories - (proteinKcal + fatKcal);
  const carbG = Math.max(50, Math.round(carbKcal / 4));

  // Default clean recipes based on Goal and Body Type
  let breakfast = "Oatmeal with whey protein, chia seeds, and half a banana";
  let lunch = "Grilled chicken breast, wild brown rice, steamed broccoli, and 1/2 avocado";
  let dinner = "Baked salmon fillet, roasted sweet potatoes, asparagus, and olive oil glaze";
  let snack = "Greek yogurt (0%) with handful of mixed almonds and fresh berries";

  if (goal === "Muscle Gain" || bodyType === "Ectomorph") {
    breakfast = "4 Whole Scrambled Eggs, 2 slices of whole grain toast, peanut butter, and a glass of milk";
    lunch = "Lean ground beef, jasmine rice, roasted zucchini, and toasted sesame seeds";
    dinner = "Seared sirloin steak, baked russet potato with light sour cream, and sautéed spinach";
    snack = "Mass gainer shake or whey protein with 1 banana, oats, and peanut butter blended";
  } else if (goal === "Weight Loss" || goal === "Fat Loss") {
    breakfast = "Egg white omelet (5 whites, 1 whole egg) with spinach, tomatoes, and 1/4 avocado";
    lunch = "Seared turkey breast, massive mixed greens salad with lemon-tahini dressing, and quinoa";
    dinner = "Grilled white fish (cod/tilapia), roasted cauliflower rice, mixed stir-fry vegetables";
    snack = "Low fat cottage cheese or 1 scoop of casein protein with cucumber slices and hummus";
  }

  return {
    calories: targetCalories,
    protein: proteinG,
    carbs: carbG,
    fat: fatG,
    meals: {
      breakfast,
      lunch,
      dinner,
      snack
    },
    waterLiters: goal === "Weight Loss" || goal === "Fat Loss" ? 4.5 : 4.0
  };
}
