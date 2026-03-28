import { motion } from "framer-motion";

const STATS = [
  { value: "500+", label: "Farmers Supported", suffix: "families impacted" },
  { value: "12", label: "Regions Covered", suffix: "across Ghana" },
  { value: "30%", label: "Waste Reduction", suffix: "in post-harvest loss" },
  { value: "100%", label: "Free Service", suffix: "always & forever", highlighted: true },
];

export function Impact() {
  return (
    <section id="impact" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row gap-12 items-end mb-16">
          <div className="flex-1">
            <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-3">Our Impact</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold">Delivering Real Results.</h3>
          </div>
          <div className="flex-1">
            <p className="text-lg text-muted-foreground">
              Numbers only tell part of the story. Behind every statistic is a farmer who was able to send their children to school, expand their crop yield, and build a more secure future because their harvest reached the market.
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
              className={`p-8 rounded-3xl border ${
                stat.highlighted 
                  ? "bg-primary text-primary-foreground border-primary shadow-glow" 
                  : "bg-card text-foreground border-border shadow-sm"
              }`}
            >
              <h4 className={`text-5xl md:text-6xl font-display font-bold mb-4 ${stat.highlighted ? "text-white" : "text-foreground"}`}>
                {stat.value}
              </h4>
              <p className={`text-xl font-bold mb-1 ${stat.highlighted ? "text-white" : "text-foreground"}`}>
                {stat.label}
              </p>
              <p className={`text-sm ${stat.highlighted ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                {stat.suffix}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
