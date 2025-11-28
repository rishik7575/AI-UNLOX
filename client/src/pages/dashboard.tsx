import { useState } from "react";
import { Navbar } from "@/components/layout/navbar";
import { weeklyPlans as plans, GoalType } from "@/lib/data"; 
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Flame, Utensils, Timer, Dumbbell, ChevronRight, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Dashboard() {
  const [goal, setGoal] = useState<GoalType>("weight-loss");
  const [selectedDay, setSelectedDay] = useState<string>("Monday");

  // Ensure types are safe
  const currentGoalPlans = plans[goal];
  const currentPlan = currentGoalPlans.find((p) => p.day === selectedDay) || currentGoalPlans[0];
  const allDays = currentGoalPlans.map((p) => p.day);

  return (
    <div className="min-h-screen bg-muted/30 pb-20">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header & Goal Toggle */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold font-heading">My Fitness Plan</h1>
            <p className="text-muted-foreground">Track your daily progress and stay consistent.</p>
          </div>
          
          <div className="bg-card p-1 rounded-xl border border-border shadow-sm flex">
            <button
              onClick={() => setGoal("weight-loss")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                goal === "weight-loss" 
                  ? "bg-primary text-primary-foreground shadow-sm" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Weight Loss
            </button>
            <button
              onClick={() => setGoal("weight-gain")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                goal === "weight-gain" 
                  ? "bg-primary text-primary-foreground shadow-sm" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Muscle Gain
            </button>
          </div>
        </div>

        {/* Day Selector */}
        <div className="flex overflow-x-auto pb-4 mb-6 gap-2 no-scrollbar">
          {allDays.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`flex-shrink-0 px-5 py-2 rounded-full border text-sm font-medium transition-all whitespace-nowrap ${
                selectedDay === day
                  ? "bg-foreground text-background border-foreground"
                  : "bg-card text-muted-foreground border-border hover:border-foreground/50"
              }`}
            >
              {day}
            </button>
          ))}
        </div>

        {/* Main Content Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${goal}-${selectedDay}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {/* Exercise Card */}
            <Card className="overflow-hidden border-none shadow-lg flex flex-col h-full group hover:shadow-xl transition-shadow">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={currentPlan.exercise.image} 
                  alt={currentPlan.exercise.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <Badge className="bg-primary text-white hover:bg-primary mb-2 border-none">
                    Workout of the Day
                  </Badge>
                  <h2 className="text-2xl font-bold">{currentPlan.exercise.title}</h2>
                </div>
              </div>
              <CardContent className="flex-1 p-6">
                <div className="flex items-center gap-6 mb-6 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Timer className="size-4" />
                    <span>{currentPlan.exercise.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Flame className="size-4 text-orange-500" />
                    <span>{currentPlan.exercise.caloriesBurned} kcal</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Dumbbell className="size-4" />
                    <span>Intensity: High</span>
                  </div>
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {currentPlan.exercise.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {currentPlan.exercise.focus.map((f) => (
                    <Badge key={f} variant="secondary" className="bg-secondary/50 text-secondary-foreground">
                      {f}
                    </Badge>
                  ))}
                </div>

                <Button className="w-full group-hover:bg-primary/90 h-12 text-md font-medium">
                  Start Workout <ChevronRight className="ml-2 size-4" />
                </Button>
              </CardContent>
            </Card>

            {/* Diet Card */}
            <Card className="overflow-hidden border-none shadow-lg flex flex-col h-full group hover:shadow-xl transition-shadow">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={currentPlan.diet.image} 
                  alt="Healthy Meal"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <Badge className="bg-green-500 text-white hover:bg-green-600 mb-2 border-none">
                    Nutrition Plan
                  </Badge>
                  <h2 className="text-2xl font-bold">Daily Intake: {currentPlan.diet.totalCalories} kcal</h2>
                </div>
              </div>
              <CardContent className="flex-1 p-6">
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-muted/50 p-3 rounded-lg text-center">
                    <span className="block text-xs text-muted-foreground uppercase tracking-wider">Protein</span>
                    <span className="text-lg font-bold text-primary">{currentPlan.diet.macros.p}</span>
                  </div>
                  <div className="bg-muted/50 p-3 rounded-lg text-center">
                    <span className="block text-xs text-muted-foreground uppercase tracking-wider">Carbs</span>
                    <span className="text-lg font-bold text-primary">{currentPlan.diet.macros.c}</span>
                  </div>
                  <div className="bg-muted/50 p-3 rounded-lg text-center">
                    <span className="block text-xs text-muted-foreground uppercase tracking-wider">Fats</span>
                    <span className="text-lg font-bold text-primary">{currentPlan.diet.macros.f}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    { label: "Breakfast", value: currentPlan.diet.breakfast },
                    { label: "Lunch", value: currentPlan.diet.lunch },
                    { label: "Dinner", value: currentPlan.diet.dinner },
                    { label: "Snacks", value: currentPlan.diet.snacks.join(", ") },
                  ].map((meal, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="mt-1 bg-primary/10 p-1 rounded">
                        <CheckCircle2 className="size-4 text-primary" />
                      </div>
                      <div>
                        <span className="text-xs font-medium text-muted-foreground uppercase">{meal.label}</span>
                        <p className="text-sm font-medium text-foreground">{meal.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <Button variant="outline" className="w-full mt-6 h-12 text-md font-medium">
                  View Full Recipe <Utensils className="ml-2 size-4" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
