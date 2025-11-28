import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import heroBg from "@assets/generated_images/futuristic_ai_gym_interface_background.png";
import { ArrowRight, Activity, Brain, Utensils, BarChart3, Play } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen font-sans pb-20 overflow-x-hidden">
      {/* Hero Section */}
      <div className="relative min-h-[90vh] w-full flex items-center justify-center">
        {/* Background Image with Creative Overlay */}
        <div className="absolute inset-0 z-0 overflow-hidden">
           <div 
            className="absolute inset-0 z-0 scale-105 animate-pulse-slow"
            style={{
              backgroundImage: `url(${heroBg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              filter: "saturate(1.2) brightness(0.8)",
            }}
          />
          {/* Gradient Overlay from Design Doc */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FFDEE9]/90 via-[#B5FFFC]/80 to-transparent mix-blend-overlay" />
          <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]" />
        </div>

        {/* Floating Shapes (Design Doc) */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#6C63FF] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-[#FF6F61] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-80 h-80 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-left"
          >
            <div className="inline-flex items-center rounded-full border border-[#6C63FF]/30 bg-white/50 px-4 py-1.5 text-sm font-bold text-[#6C63FF] backdrop-blur-md mb-6 shadow-sm">
              <span className="flex h-2.5 w-2.5 rounded-full bg-[#6C63FF] mr-2 animate-pulse"></span>
              AI-Powered Fitness Revolution
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold text-[#333] tracking-tight leading-[1.1] mb-6 drop-shadow-sm font-heading">
              TRAIN SMARTER <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6C63FF] to-[#FF6F61]">
                NOT HARDER
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-10 max-w-lg leading-relaxed font-medium">
              Experience the future of fitness with real-time AI form correction, personalized diet plans, and behavioral coaching.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link href="/dashboard">
                <Button size="lg" className="text-lg px-8 h-16 rounded-full gradient-primary shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 font-bold tracking-wide">
                  START JOURNEY <ArrowRight className="ml-2 size-5" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="text-lg px-8 h-16 rounded-full border-2 border-[#6C63FF] text-[#6C63FF] hover:bg-[#6C63FF] hover:text-white transition-all duration-300 font-bold bg-white/50 backdrop-blur-sm">
                <Play className="mr-2 size-5 fill-current" /> WATCH DEMO
              </Button>
            </div>
          </motion.div>

          {/* Hero Visual/Mockup Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative"
          >
             <div className="relative z-10 rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.2)] border-4 border-white/50 glass-panel p-2 rotate-2 hover:rotate-0 transition-transform duration-500">
                <img 
                  src={heroBg} 
                  alt="App Dashboard" 
                  className="rounded-2xl w-full h-auto object-cover opacity-90"
                />
                {/* Floating UI Element */}
                <div className="absolute -bottom-10 -left-10 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-4 animate-bounce-slow">
                  <div className="bg-orange-100 p-3 rounded-full">
                    <Activity className="size-6 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-bold uppercase">Calories Burned</p>
                    <p className="text-xl font-bold text-gray-800">450 kcal</p>
                  </div>
                </div>
             </div>
          </motion.div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="py-24 container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-heading bg-clip-text text-transparent bg-gradient-to-r from-[#6C63FF] to-[#FF6F61]">
            Complete AI Ecosystem
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Everything you need to transform your body and mind, powered by advanced machine learning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: Activity,
              title: "Workout Detection",
              desc: "Real-time form correction using computer vision.",
              color: "text-[#6C63FF]",
              bg: "bg-[#6C63FF]/10",
              gradient: "from-[#6C63FF] to-blue-500"
            },
            {
              icon: Utensils,
              title: "Smart Dietician",
              desc: "Dynamic meal planning that adapts to your metabolism.",
              color: "text-[#FF6F61]",
              bg: "bg-[#FF6F61]/10",
               gradient: "from-[#FF6F61] to-orange-500"
            },
            {
              icon: Brain,
              title: "Behavioral AI",
              desc: "Predicts motivation dips and provides personalized nudges.",
              color: "text-purple-500",
              bg: "bg-purple-500/10",
               gradient: "from-purple-500 to-pink-500"
            },
            {
              icon: BarChart3,
              title: "Performance Analytics",
              desc: "Deep insights into your progress with AI scoring.",
              color: "text-cyan-500",
              bg: "bg-cyan-500/10",
               gradient: "from-cyan-500 to-teal-500"
            },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel p-8 rounded-3xl hover:-translate-y-2 transition-all duration-300 group cursor-pointer"
            >
              <div className={`size-14 rounded-2xl ${feature.bg} ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-sm`}>
                <feature.icon className="size-7" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800 font-heading">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed">
                {feature.desc}
              </p>
              <div className={`h-1 w-12 rounded-full mt-6 bg-gradient-to-r ${feature.gradient}`}></div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
