import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Users, Truck, BarChart3, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const PREVIEW_SECTIONS = [
  {
    icon: Users,
    label: "About Us",
    title: "Who We Are",
    desc: "A non-profit solving the transportation challenge that costs rural Ghanaian farmers their livelihoods.",
    href: "/about",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Truck,
    label: "How It Works",
    title: "Simple 4-Step Process",
    desc: "From a simple request by SMS to fresh produce arriving at the market — we handle all the logistics.",
    href: "/how-it-works",
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    icon: BarChart3,
    label: "Our Impact",
    title: "Real Results",
    desc: "500+ farmers, 12 regions, 30% reduction in post-harvest loss — all at zero cost to farmers.",
    href: "/impact",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Heart,
    label: "Get Involved",
    title: "Join the Mission",
    desc: "Donate, volunteer, or partner with us. Every contribution moves another harvest forward.",
    href: "/get-involved",
    color: "text-accent",
    bg: "bg-accent/10",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background w-full">
      <Navbar />
      <main>
        <Hero />

        {/* Section Preview Cards */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-3">Explore AgriMove</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold mb-5">Everything You Need to Know</h3>
              <p className="text-lg text-muted-foreground">
                From our story to our impact, explore how we're moving farmers forward across Ghana.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PREVIEW_SECTIONS.map((section, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                >
                  <Link href={section.href} className="block h-full group">
                    <div className="h-full bg-card border border-border rounded-2xl p-7 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col">
                      <div className={`w-12 h-12 rounded-xl ${section.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                        <section.icon className={`h-6 w-6 ${section.color}`} />
                      </div>
                      <p className={`text-xs font-semibold tracking-wider uppercase mb-2 ${section.color}`}>{section.label}</p>
                      <h4 className="text-xl font-bold mb-3">{section.title}</h4>
                      <p className="text-muted-foreground text-sm leading-relaxed flex-1">{section.desc}</p>
                      <div className={`flex items-center gap-1 mt-5 text-sm font-semibold ${section.color} group-hover:gap-2 transition-all`}>
                        Learn more <ArrowRight className="h-4 w-4" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <section className="py-20 bg-primary">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
                Ready to Move Farmers Forward?
              </h2>
              <p className="text-xl text-white/80 mb-10">
                Join hundreds of supporters helping smallholder farmers access markets and build better lives.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold" asChild>
                  <Link href="/get-involved">Support the Mission <ArrowRight className="ml-2 h-5 w-5" /></Link>
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary" asChild>
                  <Link href="/about">Learn Our Story</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
