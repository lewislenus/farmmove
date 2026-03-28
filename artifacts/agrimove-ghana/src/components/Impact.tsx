import { motion } from "framer-motion";

const STATS = [
  { value: "500+", label: "Farmers Supported", suffix: "Families impacted" },
  { value: "12", label: "Regions Covered", suffix: "Across Ghana" },
  { value: "30%", label: "Waste Reduction", suffix: "In post-harvest loss" },
  { value: "100%", label: "Free Service", suffix: "Always & forever", highlighted: true },
];

export function Impact() {
  return (
    <section id="impact" className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row gap-12 items-end mb-20">
          <div className="flex-1">
            <div className="inline-flex items-center text-muted-foreground text-sm font-medium tracking-wide uppercase mb-6">
              <span className="text-primary mr-2 text-xl leading-none">•</span>
              Our Impact
            </div>
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight">
              Delivering Real Results.
            </h3>
          </div>
          <div className="flex-1">
            <p className="text-lg text-muted-foreground max-w-xl">
              Numbers only tell part of the story. Behind every statistic is a farmer who was able to build a more secure future because their harvest reached the market.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`p-10 rounded-[2rem] border transition-colors ${
                stat.highlighted 
                  ? "bg-accent text-accent-foreground border-accent" 
                  : "bg-card text-foreground border-border/60 hover:border-border"
              }`}
            >
              <h4 className="text-5xl md:text-6xl font-display font-bold mb-4 tracking-tight">
                {stat.value}
              </h4>
              <p className="text-xl font-bold mb-2">
                {stat.label}
              </p>
              <p className={`text-sm ${stat.highlighted ? "text-accent-foreground/70" : "text-muted-foreground"}`}>
                {stat.suffix}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
