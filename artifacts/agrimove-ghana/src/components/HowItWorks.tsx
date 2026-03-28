import { motion } from "framer-motion";

const STEPS = [
  {
    number: "01",
    title: "Request Pickup",
    description: "Farmers or cooperative leaders submit a transport request via SMS, phone call, or community agents."
  },
  {
    number: "02",
    title: "Route Scheduling",
    description: "Our logistics team consolidates requests and schedules efficient routes to maximize truck capacity."
  },
  {
    number: "03",
    title: "Farm Transport",
    description: "AgriMove trucks arrive at the farm gate to collect the harvest and transport it safely."
  },
  {
    number: "04",
    title: "Market Sales",
    description: "Farmers arrive at the market with fresh produce, sell at competitive prices, and keep 100% profits."
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center text-muted-foreground text-sm font-medium tracking-wide uppercase mb-6">
              <span className="text-primary mr-2 text-xl leading-none">•</span>
              Simple Process
            </div>
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight">
              How AgriMove Works
            </h3>
          </div>
          <p className="text-lg text-muted-foreground max-w-md">
            We've designed a streamlined process to ensure farmers can focus on what they do best: farming. We handle the rest.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-card rounded-[2rem] p-8 border border-border/40 hover:border-border transition-colors duration-300"
            >
              <div className="text-4xl font-display font-light text-muted-foreground/30 mb-8">
                {step.number}
              </div>
              <h4 className="text-xl font-bold mb-3">{step.title}</h4>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
