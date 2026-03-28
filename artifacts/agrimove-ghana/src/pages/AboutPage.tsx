import { Navbar } from "@/components/Navbar";
import { About } from "@/components/About";
import { Testimonials } from "@/components/Testimonials";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

function PageHero() {
  return (
    <section className="relative pt-32 pb-20 bg-gradient-to-b from-primary/10 to-background overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 right-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-primary font-semibold tracking-wider uppercase text-sm mb-4">Our Story</span>
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">About AgriMove Ghana</h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            We started with a simple observation: hardworking farmers were losing their harvests not because of bad farming, but because they couldn't get their produce to market.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background w-full">
      <Navbar />
      <main>
        <PageHero />
        <About />
        <Testimonials />

        {/* CTA */}
        <section className="py-16 bg-background border-t border-border">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <h3 className="text-3xl font-display font-bold mb-4">Want to be part of the story?</h3>
            <p className="text-muted-foreground mb-8">Join us as a volunteer, partner, or donor and help us reach more farmers.</p>
            <Button size="lg" asChild>
              <Link href="/get-involved">Get Involved <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
