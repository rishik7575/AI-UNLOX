import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import heroBg from "@assets/generated_images/futuristic_ai_gym_interface_background.png";
import { ArrowRight, Activity, Brain, Utensils, BarChart3 } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/30">
      {/* Hero Section */}
      <div className="relative h-screen w-full overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${heroBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background/90" />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto h-full flex flex-col justify-center px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm text-primary backdrop-blur-md mb-6">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
              AI-Powered Fitness Revolution
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight mb-6 drop-shadow-lg">
              Your Intelligent <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">
                Gym Assistant
              </span>
            </h1>
            <p className="text-xl text-gray-200 mb-8 max-w-xl leading-relaxed">
              The unified ecosystem that understands, adapts, and enhances your fitness journey using computer vision and behavioral AI.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link href="/dashboard">
                <Button size="lg" className="text-lg px-8 h-14 rounded-full shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] transition-all">
                  Start Your Journey <ArrowRight className="ml-2 size-5" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="text-lg px-8 h-14 rounded-full bg-white/5 border-white/10 text-white hover:bg-white/10 hover:text-white backdrop-blur-md">
                View Demo
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="py-24 container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Complete AI Ecosystem</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Everything you need to transform your body and mind, powered by advanced machine learning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: Activity,
              title: "Workout Detection",
              desc: "Real-time form correction using computer vision to prevent injury and maximize gains.",
              color: "text-blue-500",
              bg: "bg-blue-500/10",
            },
            {
              icon: Utensils,
              title: "Smart Dietician",
              desc: "Dynamic meal planning that adapts to your metabolic rate and daily activity.",
              color: "text-green-500",
              bg: "bg-green-500/10",
            },
            {
              icon: Brain,
              title: "Behavioral AI",
              desc: "Predicts motivation dips and provides personalized nudges to keep you consistent.",
              color: "text-purple-500",
              bg: "bg-purple-500/10",
            },
            {
              icon: BarChart3,
              title: "Performance Analytics",
              desc: "Deep insights into your progress with pose-to-performance scoring metrics.",
              color: "text-orange-500",
              bg: "bg-orange-500/10",
            },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl border border-border bg-card hover:shadow-lg transition-all group"
            >
              <div className={`size-12 rounded-xl ${feature.bg} ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="size-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
