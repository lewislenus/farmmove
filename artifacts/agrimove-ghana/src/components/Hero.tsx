import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-end pt-32 pb-16 overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=2000"
          alt="Golden sunrise farm"
          className="w-full h-full object-cover object-center"
        />
        {/* Dark gradient overlay ONLY on the bottom-left */}
        <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/20 to-transparent sm:from-black/90 sm:via-black/40 sm:w-2/3"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col md:flex-row justify-between items-end gap-12 lg:gap-20">
        
        {/* Text Content in BOTTOM-LEFT */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 text-left w-full max-w-3xl"
        >
          {/* Small pill badge top-left */}
          <div className="inline-flex items-center px-4 py-2 rounded-full glass bg-white/20 text-white border-white/20 mb-6 text-sm font-medium tracking-wide">
            Free Agricultural Transport
          </div>
          
          <h1 className="text-6xl sm:text-7xl lg:text-[5.5rem] font-display font-bold text-white leading-[1.05] tracking-tight mb-6">
            Moving Farmers Forward.
          </h1>
          
          <p className="text-lg text-white/80 max-w-xl mb-10 leading-relaxed font-light">
            Providing free transportation to help rural farmers access markets, reduce post-harvest waste, and increase their income.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-start gap-4">
            <Button size="lg" variant="accent" className="w-full sm:w-auto" asChild>
              <a href="#get-involved">
                Support the Mission <ArrowUpRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </motion.div>

        {/* Mission Glassmorphism Card in BOTTOM-RIGHT */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="w-full md:w-80 relative"
        >
          <div className="glass bg-black/60 rounded-3xl p-6 relative overflow-hidden border border-white/10 text-white">
            <h3 className="text-xl font-display font-bold mb-3">Our Mission</h3>
            <p className="text-white/70 leading-relaxed mb-6 text-sm">
              To eliminate the logistics barrier for smallholder farmers in Ghana, ensuring every harvest reaches its destination.
            </p>
            <a href="#about" className="inline-flex items-center text-sm font-bold text-accent hover:text-white transition-colors">
              Learn More <ArrowUpRight className="ml-1 h-4 w-4" />
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
