import weightLossExerciseImg from "@assets/generated_images/high_energy_cardio_workout.png";
import weightGainExerciseImg from "@assets/generated_images/weightlifting_muscle_gain_workout.png";
import weightLossFoodImg from "@assets/generated_images/healthy_weight_loss_salad_bowl.png";
import weightGainFoodImg from "@assets/generated_images/high_protein_muscle_gain_meal.png";

export type GoalType = "weight-loss" | "weight-gain";

export interface DailyPlan {
  day: string;
  exercise: {
    title: string;
    description: string;
    duration: string;
    caloriesBurned: number;
    image: string;
    focus: string[];
  };
  diet: {
    breakfast: string;
    lunch: string;
    dinner: string;
    snacks: string[];
    totalCalories: number;
    macros: { p: string; c: string; f: string };
    image: string;
  };
}

export const weeklyPlans: Record<GoalType, DailyPlan[]> = {
  "weight-loss": [
    {
      day: "Monday",
      exercise: {
        title: "HIIT Cardio Blast",
        description: "High-intensity interval training to maximize fat burn.",
        duration: "45 mins",
        caloriesBurned: 450,
        image: weightLossExerciseImg,
        focus: ["Cardio", "Endurance", "Core"],
      },
      diet: {
        breakfast: "Oatmeal with berries and almond butter",
        lunch: "Grilled chicken salad with avocado dressing",
        dinner: "Baked salmon with steamed broccoli and quinoa",
        snacks: ["Apple slices", "Greek yogurt"],
        totalCalories: 1800,
        macros: { p: "140g", c: "180g", f: "60g" },
        image: weightLossFoodImg,
      },
    },
    {
      day: "Tuesday",
      exercise: {
        title: "Tabata Core & Legs",
        description: "Focus on lower body strength with short rest intervals.",
        duration: "40 mins",
        caloriesBurned: 380,
        image: weightLossExerciseImg,
        focus: ["Legs", "Abs", "Agility"],
      },
      diet: {
        breakfast: "Smoothie bowl (spinach, banana, protein powder)",
        lunch: "Turkey wrap with whole wheat tortilla",
        dinner: "Stir-fried tofu with mixed vegetables",
        snacks: ["Carrot sticks", "Handful of almonds"],
        totalCalories: 1750,
        macros: { p: "130g", c: "170g", f: "55g" },
        image: weightLossFoodImg,
      },
    },
    {
      day: "Wednesday",
      exercise: {
        title: "Active Recovery Yoga",
        description: "Low impact stretching and mobility flow.",
        duration: "60 mins",
        caloriesBurned: 200,
        image: weightLossExerciseImg,
        focus: ["Flexibility", "Mobility", "Mindfulness"],
      },
      diet: {
        breakfast: "Scrambled eggs with spinach and toast",
        lunch: "Lentil soup with side salad",
        dinner: "Grilled chicken breast with zucchini noodles",
        snacks: ["Pear", "Cottage cheese"],
        totalCalories: 1600,
        macros: { p: "145g", c: "150g", f: "50g" },
        image: weightLossFoodImg,
      },
    },
    {
        day: "Thursday",
        exercise: {
          title: "Full Body Circuit",
          description: "Compound movements hitting every muscle group.",
          duration: "50 mins",
          caloriesBurned: 500,
          image: weightLossExerciseImg,
          focus: ["Strength", "Cardio", "Coordination"],
        },
        diet: {
          breakfast: "Greek yogurt parfait with granola",
          lunch: "Tuna salad lettuce wraps",
          dinner: "Lean beef stir-fry with peppers",
          snacks: ["Orange", "Protein bar"],
          totalCalories: 1850,
          macros: { p: "150g", c: "175g", f: "65g" },
          image: weightLossFoodImg,
        },
      },
      {
        day: "Friday",
        exercise: {
          title: "Sprint Intervals",
          description: "Explosive running intervals on track or treadmill.",
          duration: "30 mins",
          caloriesBurned: 400,
          image: weightLossExerciseImg,
          focus: ["Speed", "Power", "Legs"],
        },
        diet: {
          breakfast: "Egg white omelet with mushrooms",
          lunch: "Quinoa bowl with black beans and corn",
          dinner: "White fish with roasted asparagus",
          snacks: ["Celery with peanut butter", "Berries"],
          totalCalories: 1700,
          macros: { p: "140g", c: "160g", f: "55g" },
          image: weightLossFoodImg,
        },
      },
      {
        day: "Saturday",
        exercise: {
          title: "Long Distance Run/Hike",
          description: "Steady state cardio outdoors.",
          duration: "90 mins",
          caloriesBurned: 600,
          image: weightLossExerciseImg,
          focus: ["Endurance", "Mental Health"],
        },
        diet: {
          breakfast: "Protein pancakes with sugar-free syrup",
          lunch: "Chicken caesar salad (light dressing)",
          dinner: "Shrimp tacos with cabbage slaw",
          snacks: ["Protein shake", "Banana"],
          totalCalories: 1900,
          macros: { p: "150g", c: "200g", f: "60g" },
          image: weightLossFoodImg,
        },
      },
      {
        day: "Sunday",
        exercise: {
          title: "Rest & Mobility",
          description: "Light foam rolling and stretching.",
          duration: "20 mins",
          caloriesBurned: 100,
          image: weightLossExerciseImg,
          focus: ["Recovery"],
        },
        diet: {
          breakfast: "Avocado toast with poached egg",
          lunch: "Vegetable soup",
          dinner: "Roast chicken with sweet potato",
          snacks: ["Dark chocolate (small piece)", "Nuts"],
          totalCalories: 1800,
          macros: { p: "130g", c: "180g", f: "60g" },
          image: weightLossFoodImg,
        },
      },
  ],
  "weight-gain": [
    {
      day: "Monday",
      exercise: {
        title: "Heavy Chest & Triceps",
        description: "Compound lifts focusing on upper body pushing strength.",
        duration: "75 mins",
        caloriesBurned: 350,
        image: weightGainExerciseImg,
        focus: ["Chest", "Triceps", "Strength"],
      },
      diet: {
        breakfast: "3 Whole eggs, 2 slices toast, avocado",
        lunch: "8oz Steak with large potato and green beans",
        dinner: "Pasta bolognese with lean beef",
        snacks: ["Protein shake with milk", "Bagel with cream cheese"],
        totalCalories: 3200,
        macros: { p: "220g", c: "350g", f: "90g" },
        image: weightGainFoodImg,
      },
    },
    {
      day: "Tuesday",
      exercise: {
        title: "Back & Biceps Power",
        description: "Deadlifts and rows for building a thick back.",
        duration: "70 mins",
        caloriesBurned: 380,
        image: weightGainExerciseImg,
        focus: ["Back", "Biceps", "Grip"],
      },
      diet: {
        breakfast: "Large bowl of oatmeal with protein powder & peanut butter",
        lunch: "Chicken breast with rice and olive oil",
        dinner: "Salmon fillet with quinoa and avocado",
        snacks: ["Greek yogurt with honey", "Trail mix"],
        totalCalories: 3100,
        macros: { p: "210g", c: "340g", f: "95g" },
        image: weightGainFoodImg,
      },
    },
    {
      day: "Wednesday",
      exercise: {
        title: "Leg Day - Quad Focus",
        description: "Squats and lunges for lower body mass.",
        duration: "80 mins",
        caloriesBurned: 450,
        image: weightGainExerciseImg,
        focus: ["Quads", "Calves", "Core"],
      },
      diet: {
        breakfast: "Breakfast burrito with eggs, beans, cheese",
        lunch: "Turkey meatballs with marinara and pasta",
        dinner: "Burger (lean beef) with baked fries",
        snacks: ["Protein bar", "Banana with peanut butter"],
        totalCalories: 3300,
        macros: { p: "200g", c: "380g", f: "100g" },
        image: weightGainFoodImg,
      },
    },
    {
        day: "Thursday",
        exercise: {
          title: "Shoulders & Abs",
          description: "Overhead pressing for broad shoulders.",
          duration: "60 mins",
          caloriesBurned: 300,
          image: weightGainExerciseImg,
          focus: ["Delts", "Traps", "Core"],
        },
        diet: {
          breakfast: "French toast with protein batter",
          lunch: "Chicken thighs with roasted sweet potato",
          dinner: "Beef stir-fry with udon noodles",
          snacks: ["Cottage cheese with fruit", "Pretzels"],
          totalCalories: 3000,
          macros: { p: "200g", c: "320g", f: "90g" },
          image: weightGainFoodImg,
        },
      },
      {
        day: "Friday",
        exercise: {
          title: "Leg Day - Hamstring/Glute",
          description: "RDLs and hip thrusts.",
          duration: "70 mins",
          caloriesBurned: 400,
          image: weightGainExerciseImg,
          focus: ["Hamstrings", "Glutes"],
        },
        diet: {
          breakfast: "Omelet with cheese and toast",
          lunch: "Tuna pasta bake",
          dinner: "Pizza (homemade with high protein base)",
          snacks: ["Protein shake", "Ice cream (small scoop)"],
          totalCalories: 3400,
          macros: { p: "210g", c: "360g", f: "110g" },
          image: weightGainFoodImg,
        },
      },
      {
        day: "Saturday",
        exercise: {
          title: "Upper Body Volume",
          description: "Pump work for chest, back, and arms.",
          duration: "60 mins",
          caloriesBurned: 350,
          image: weightGainExerciseImg,
          focus: ["Hypertrophy", "Upper Body"],
        },
        diet: {
          breakfast: "Pancakes with eggs and bacon",
          lunch: "Sub sandwich with double meat",
          dinner: "Curry chicken with rice and naan",
          snacks: ["Protein smoothie", "Nuts"],
          totalCalories: 3500,
          macros: { p: "200g", c: "400g", f: "100g" },
          image: weightGainFoodImg,
        },
      },
      {
        day: "Sunday",
        exercise: {
          title: "Rest & Feed",
          description: "Complete rest to allow muscle growth.",
          duration: "0 mins",
          caloriesBurned: 0,
          image: weightGainExerciseImg,
          focus: ["Growth", "Sleep"],
        },
        diet: {
          breakfast: "Bagel with smoked salmon and cream cheese",
          lunch: "Roast beef dinner with all trimmings",
          dinner: "Leftover roast or sandwich",
          snacks: ["Cheesecake", "Milk"],
          totalCalories: 3000,
          macros: { p: "180g", c: "300g", f: "100g" },
          image: weightGainFoodImg,
        },
      },
  ],
};
