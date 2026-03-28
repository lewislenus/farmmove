import { Navbar } from "@/components/Navbar";
import { Impact } from "@/components/Impact";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, TrendingUp, Sprout, DollarSign, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

function PageHero() {
  return (
    <section className="relative pt-32 pb-20 bg-gradient-to-b from-primary/10 to-background overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/3 w-72 h-72 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-primary font-semibold tracking-wider uppercase text-sm mb-4">Real Results</span>
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">Our Impact</h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Every trip we make is a family that eats better, a child who stays in school, and a farmer who invests back into their land.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

const IMPACT_STORIES = [
  {
    icon: TrendingUp,
    title: "Income Growth",
    stat: "47%",
    desc: "Average increase in monthly income for farmers using AgriMove compared to before the program.",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Sprout,
    title: "Crops Transported",
    stat: "850+",
    desc: "Tonnes of fresh produce successfully transported to market in the last 12 months.",
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    icon: DollarSign,
    title: "Savings for Farmers",
    stat: "GHS 0",
    desc: "Total cost charged to every farmer who has used our service — always 100% free.",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Globe,
    title: "Districts Reached",
    stat: "28+",
    desc: "Local government districts across Ghana where our transport network is active.",
    color: "text-accent",
    bg: "bg-accent/10",
  },
];

function DeepDiveStats() {
  return (
    <section className="py-20 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Beyond the Numbers</h2>
          <p className="text-muted-foreground text-lg">A closer look at the direct outcomes our work creates.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {IMPACT_STORIES.map((story, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-card border border-border rounded-2xl p-7 hover:shadow-lg transition-shadow"
            >
              <div className={`w-12 h-12 rounded-xl ${story.bg} flex items-center justify-center mb-5`}>
                <story.icon className={`h-6 w-6 ${story.color}`} />
              </div>
              <p className={`text-4xl font-display font-bold mb-2 ${story.color}`}>{story.stat}</p>
              <h4 className="font-bold text-lg mb-2">{story.title}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">{story.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ImpactPage() {
  return (
    <div className="min-h-screen bg-background w-full">
      <Navbar />
      <main>
        <PageHero />
        <Impact />
        <DeepDiveStats />

        {/* CTA */}
        <section className="py-16 bg-primary text-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <h3 className="text-3xl font-display font-bold mb-4 text-white">Help Us Grow This Impact</h3>
            <p className="text-white/80 mb-8">Your donation or partnership directly adds more farmers to our network.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold" asChild>
                <Link href="/get-involved">Support the Mission <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary" asChild>
                <Link href="/about">Read Our Story</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
