import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Truck } from "lucide-react";
import { Link } from "wouter";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        {/* landing page hero scenic farm sunrise with farmers */}
        <img
          src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&q=80&w=2000"
          alt="Farmers in a field at sunrise"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background/95 dark:to-background"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 text-center lg:text-left pt-10 lg:pt-0"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass bg-white/10 text-white/90 border-white/20 mb-6 text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            Empowering Smallholder Farmers in Ghana
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-white leading-tight mb-6">
            Moving Farmers <br/>
            <span className="text-accent">Forward.</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed font-light">
            Providing free transportation to help rural farmers access markets, reduce post-harvest waste, and increase their income.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <Button size="lg" variant="accent" className="w-full sm:w-auto" asChild>
              <Link href="/get-involved">
                Support the Mission <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/30 text-white hover:bg-white hover:text-primary" asChild>
              <Link href="/how-it-works">How It Works</Link>
            </Button>
          </div>
        </motion.div>

        {/* Floating Glass Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="hidden lg:block flex-1 relative"
        >
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full"></div>
          <div className="glass-card rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Truck className="h-32 w-32" />
            </div>
            
            <h3 className="text-2xl font-display font-bold text-foreground mb-4 relative z-10">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed mb-6 relative z-10 text-lg">
              To eliminate the logistics barrier for smallholder farmers in Ghana, ensuring that every harvest reaches its destination. We believe mobility is the key to rural economic empowerment.
            </p>
            
            <div className="grid grid-cols-2 gap-4 border-t border-border/50 pt-6 mt-2 relative z-10">
              <div>
                <p className="text-3xl font-bold text-primary mb-1">0%</p>
                <p className="text-sm text-muted-foreground font-medium">Cost to Farmers</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-accent mb-1">100%</p>
                <p className="text-sm text-muted-foreground font-medium">Community Driven</p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
