import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";

const TABS = [
  {
    id: "about",
    label: "Who We Are",
    content: "AgriMove Ghana is a non-profit organization dedicated to solving one of the most critical challenges in agriculture: logistics. In rural Ghana, countless farmers lose their harvest simply because they cannot afford or access transportation to local markets. We step in to bridge this gap, providing reliable, free transit services directly from farm to market.",
    points: ["Registered Non-Profit in Ghana", "Led by local logistics experts", "100% focused on smallholder farmers"]
  },
  {
    id: "vision",
    label: "Our Vision",
    content: "A future where no farmer's hard work goes to waste due to lack of mobility. We envision a thriving rural economy in Ghana where smallholder farmers have equitable access to markets, allowing them to scale their operations, support their families, and feed the nation without the constant fear of post-harvest losses.",
    points: ["Zero post-harvest loss due to transit", "Empowered rural communities", "Sustainable agricultural supply chains"]
  },
  {
    id: "mission",
    label: "Our Mission",
    content: "To provide free, reliable, and timely transportation services to smallholder farmers. By eliminating logistics costs, we empower farmers to negotiate better prices, reduce crop spoilage, and reinvest their hard-earned money back into their farms and communities.",
    points: ["Free fleet operations", "Strategic market routing", "Community-based scheduling"]
  }
];

export function About() {
  const [activeTab, setActiveTab] = useState(TABS[0].id);

  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/5] sm:aspect-square lg:aspect-[4/5] rounded-3xl overflow-hidden relative">
              {/* about section fresh produce harvest */}
              <img 
                src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=80&w=1000" 
                alt="Fresh harvest in Ghana" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              
              {/* Overlay Stat */}
              <div className="absolute bottom-8 left-8 right-8 glass-card rounded-2xl p-6">
                <p className="text-primary font-bold text-4xl mb-1">40%</p>
                <p className="text-foreground font-medium">Of food in Sub-Saharan Africa is lost between farm and market. We are changing this.</p>
              </div>
            </div>
            
            {/* Decorative blob */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-accent/20 rounded-full blur-2xl -z-10"></div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-3">About Us</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold mb-8">The Engine Behind the Harvest.</h3>

            {/* Custom Tabs */}
            <div className="flex flex-wrap gap-2 mb-8 p-1 bg-muted rounded-xl">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "relative px-6 py-2.5 text-sm font-semibold rounded-lg transition-colors z-10 flex-1 sm:flex-none",
                    activeTab === tab.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="active-tab"
                      className="absolute inset-0 bg-background rounded-lg shadow-sm -z-10 border border-border/50"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="min-h-[200px]">
              <AnimatePresence mode="wait">
                {TABS.map((tab) => activeTab === tab.id && (
                  <motion.div
                    key={tab.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                      {tab.content}
                    </p>
                    <ul className="space-y-4">
                      {tab.points.map((point, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-foreground font-medium">
                          <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
