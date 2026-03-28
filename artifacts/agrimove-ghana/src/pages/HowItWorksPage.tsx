import { Navbar } from "@/components/Navbar";
import { HowItWorks } from "@/components/HowItWorks";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Phone, MessageSquare, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

function PageHero() {
  return (
    <section className="relative pt-32 pb-20 bg-gradient-to-b from-secondary/40 to-background overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-primary font-semibold tracking-wider uppercase text-sm mb-4">Simple Process</span>
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">How AgriMove Works</h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            We've designed our logistics process to be as simple as a phone call. Farmers focus on farming — we handle everything else.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

const CONTACT_METHODS = [
  { icon: Phone, title: "Call Us", desc: "Farmers call our free hotline to register a transport request.", detail: "+233 20 000 0000" },
  { icon: MessageSquare, title: "Send an SMS", desc: "Text your location and produce quantity to our short code.", detail: "SMS: 1234" },
  { icon: MapPin, title: "Visit an Agent", desc: "Find a local AgriMove community agent in your district.", detail: "10+ regional offices" },
  { icon: Clock, title: "Response Time", desc: "We confirm all requests within 24 hours of submission.", detail: "Within 24 hours" },
];

function RequestSection() {
  return (
    <section className="py-20 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">How to Request Transport</h2>
          <p className="text-muted-foreground text-lg">Three easy ways for farmers to get a free pickup scheduled.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CONTACT_METHODS.map((method, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-card border border-border rounded-2xl p-6 text-center hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <method.icon className="h-7 w-7 text-primary" />
              </div>
              <h4 className="font-bold text-lg mb-2">{method.title}</h4>
              <p className="text-muted-foreground text-sm mb-3">{method.desc}</p>
              <span className="text-primary font-semibold text-sm">{method.detail}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-background w-full">
      <Navbar />
      <main>
        <PageHero />
        <HowItWorks />
        <RequestSection />

        {/* CTA */}
        <section className="py-16 bg-primary/5 border-t border-border">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <h3 className="text-3xl font-display font-bold mb-4">See the Impact We're Making</h3>
            <p className="text-muted-foreground mb-8">Find out how this simple process is transforming livelihoods across rural Ghana.</p>
            <Button size="lg" asChild>
              <Link href="/impact">View Our Impact <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
