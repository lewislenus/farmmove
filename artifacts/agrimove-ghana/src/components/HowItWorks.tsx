import { motion } from "framer-motion";
import { Smartphone, CalendarClock, Truck, HandCoins } from "lucide-react";

const STEPS = [
  {
    icon: Smartphone,
    title: "1. Request",
    description: "Farmers or cooperative leaders submit a transport request via SMS, phone call, or our community agents."
  },
  {
    icon: CalendarClock,
    title: "2. Schedule",
    description: "Our logistics team consolidates requests and schedules efficient routes to maximize truck capacity."
  },
  {
    icon: Truck,
    title: "3. Transport",
    description: "AgriMove trucks arrive at the farm gate to collect the harvest and transport it safely to designated markets."
  },
  {
    icon: HandCoins,
    title: "4. Sell & Grow",
    description: "Farmers arrive at the market with fresh produce, sell at competitive prices, and keep 100% of their profits."
  }
];

export function HowItWorks() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="how-it-works" className="py-24 bg-secondary/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-3">Simple Process</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold mb-6">How AgriMove Works</h3>
          <p className="text-lg text-muted-foreground">
            We've designed a streamlined process to ensure farmers can focus on what they do best: farming. We handle the rest.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {STEPS.map((step, idx) => (
            <motion.div 
              key={idx} 
              variants={itemVariants}
              className="bg-card rounded-2xl p-8 border border-border/50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative group"
            >
              {/* Connector Line (hidden on last item and on mobile) */}
              {idx < STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-[2px] bg-gradient-to-r from-border to-transparent -z-10 -ml-4"></div>
              )}
              
              <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <step.icon className="h-8 w-8" />
              </div>
              
              <h4 className="text-xl font-display font-bold mb-3">{step.title}</h4>
              <p className="text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
