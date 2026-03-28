import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const TABS = [
  { id: "about", label: "About Us" },
  { id: "mission", label: "Mission" },
  { id: "vision", label: "Vision" },
];

export function About() {
  const [activeTab, setActiveTab] = useState(TABS[0].id);

  return (
    <section id="about" className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Tab Navigation */}
        <div className="flex flex-wrap gap-2 mb-16 border-b border-border/40 pb-6">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "px-6 py-2.5 text-sm font-semibold rounded-full transition-all duration-300",
                activeTab === tab.id 
                  ? "bg-accent text-accent-foreground" 
                  : "bg-white border border-border text-foreground hover:bg-secondary"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-[1fr_2fr] gap-16 items-start">
          
          {/* Left Side Label */}
          <div>
            <div className="inline-flex items-center text-muted-foreground text-sm font-medium tracking-wide uppercase">
              <span className="text-primary mr-2 text-xl leading-none">•</span>
              Who We Are at AgriMove Ghana
            </div>
          </div>

          {/* Right Content Area */}
          <div>
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-8">
              With years of dedication to rural transport, we're committed to helping Ghanaian farmers reach markets and build better lives.
            </h3>
            
            <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-3xl">
              AgriMove Ghana is dedicated to solving one of the most critical challenges in agriculture: logistics. In rural Ghana, countless farmers lose their harvest simply because they cannot afford or access transportation. We bridge this gap, providing reliable, free transit services directly from farm to market.
            </p>
            
            <Button variant="outline" size="lg" className="mb-24">
              Learn More
            </Button>

            {/* Bottom Cards Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {/* Card 1 */}
              <div className="relative h-64 rounded-3xl overflow-hidden group">
                <img 
                  src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=80&w=800" 
                  alt="Harvest" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 p-8 flex flex-col justify-end text-white">
                  <div className="absolute top-6 right-6 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md">
                    <ArrowUpRight className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-4xl font-display font-bold mb-1">500+</h4>
                    <p className="text-white/80 text-sm font-medium">Farmers Supported</p>
                  </div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="relative h-64 rounded-3xl bg-accent p-8 flex flex-col justify-end text-accent-foreground group overflow-hidden">
                <div className="absolute top-6 right-6 w-10 h-10 bg-black/10 rounded-full flex items-center justify-center transition-transform group-hover:bg-black/20">
                  <ArrowUpRight className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-4xl font-display font-bold mb-1">30%</h4>
                  <p className="text-accent-foreground/80 text-sm font-medium">Waste Reduction</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
