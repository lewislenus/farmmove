import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Phone, MessageSquare, MapPin, Clock, Truck, BarChart3, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const STEPS = [
  {
    number: "01",
    title: "Request Pickup",
    description: "Farmers or cooperative leaders submit a transport request via SMS, phone call, or by visiting a local community agent.",
    icon: Phone,
    color: "bg-accent",
  },
  {
    number: "02",
    title: "Route Scheduling",
    description: "Our logistics team consolidates multiple farm requests into optimised routes to maximise each truck's capacity.",
    icon: BarChart3,
    color: "bg-primary",
  },
  {
    number: "03",
    title: "Farm Collection",
    description: "AgriMove trucks arrive at the farm gate to collect the harvest, loaded safely and delivered on schedule.",
    icon: Truck,
    color: "bg-accent",
  },
  {
    number: "04",
    title: "Market Delivery",
    description: "Farmers arrive at market with fresh produce, sell at competitive prices, and keep 100% of their earnings.",
    icon: CheckCircle2,
    color: "bg-primary",
  },
];

const CONTACT_METHODS = [
  {
    icon: Phone,
    title: "Call Our Hotline",
    desc: "Speak directly to a logistics coordinator who will register your pickup request.",
    detail: "+233 20 000 0000",
    highlight: true,
  },
  {
    icon: MessageSquare,
    title: "Send an SMS",
    desc: "Text your location, produce type, and approximate quantity to our short code.",
    detail: "SMS: 1234",
    highlight: false,
  },
  {
    icon: MapPin,
    title: "Visit a Community Agent",
    desc: "Find a local AgriMove agent in your district who can register your request in person.",
    detail: "10+ regional offices",
    highlight: false,
  },
  {
    icon: Clock,
    title: "Fast Confirmation",
    desc: "We confirm and schedule all transport requests within 24 hours of submission.",
    detail: "Under 24 hours",
    highlight: false,
  },
];

const FAQ = [
  {
    question: "Is the service really free?",
    answer: "Yes, 100%. AgriMove Ghana operates as a non-profit and our transport is funded entirely by donors and corporate partners. Farmers pay nothing.",
  },
  {
    question: "What regions do you cover?",
    answer: "We currently operate in 12 regions across Ghana, including Eastern, Ashanti, Northern, Volta, and Brong-Ahafo. We are expanding regularly.",
  },
  {
    question: "What types of produce do you transport?",
    answer: "We transport all staple crops including tomatoes, yams, plantain, maize, cassava, peppers, and leafy vegetables. We handle produce with care to minimise damage.",
  },
  {
    question: "How much can each truck carry?",
    answer: "Our trucks carry between 3 and 10 tonnes depending on the vehicle. We consolidate multiple farm collections into single routes to run efficiently.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-background w-full">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] flex items-end overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=2000"
          alt="Agricultural truck on road"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-white/90 text-sm font-medium mb-6 border border-white/20">
              Simple Process
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white leading-tight mb-4 max-w-3xl">
              How AgriMove Works.
            </h1>
            <p className="text-white/75 text-lg max-w-xl leading-relaxed">
              We've designed our logistics process to be as simple as a phone call. Farmers focus on farming — we handle everything else.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-xl">
              <div className="inline-flex items-center text-muted-foreground text-sm font-medium tracking-wide uppercase mb-6">
                <span className="text-primary mr-2 text-xl leading-none">•</span>
                The Journey
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight">
                Four steps from farm to market.
              </h2>
            </div>
            <p className="text-lg text-muted-foreground max-w-sm">
              Every trip follows the same simple, reliable process — designed with farmers in mind.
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
                className="bg-card rounded-[2rem] p-8 border border-border/40 hover:border-border transition-colors group"
              >
                <div className="text-4xl font-display font-light text-muted-foreground/25 mb-6">
                  {step.number}
                </div>
                <div className={`w-12 h-12 rounded-2xl ${step.color} flex items-center justify-center mb-6 transition-transform group-hover:scale-110`}>
                  <step.icon className={`h-6 w-6 ${step.color === "bg-accent" ? "text-accent-foreground" : "text-white"}`} />
                </div>
                <h4 className="text-xl font-bold mb-3">{step.title}</h4>
                <p className="text-muted-foreground leading-relaxed text-sm">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Visual Banner */}
      <section className="relative py-32 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=2000"
          alt="Sunrise farm"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-10 text-center text-white">
            {[
              { value: "500+", label: "Farmers Served" },
              { value: "12", label: "Regions Active" },
              { value: "24h", label: "Response Time" },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <p className="text-6xl md:text-7xl font-display font-bold mb-3">{stat.value}</p>
                <p className="text-white/70 text-lg font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Request */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center text-muted-foreground text-sm font-medium tracking-wide uppercase mb-6">
              <span className="text-primary mr-2 text-xl leading-none">•</span>
              Contact Methods
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Three ways to book a pickup.</h2>
            <p className="text-muted-foreground text-lg">No smartphone required. We meet farmers wherever they are.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CONTACT_METHODS.map((method, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`rounded-[2rem] p-8 border transition-colors ${
                  method.highlight
                    ? "bg-accent border-accent text-accent-foreground"
                    : "bg-card border-border/40 hover:border-border"
                }`}
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 ${
                  method.highlight ? "bg-black/10" : "bg-primary/10"
                }`}>
                  <method.icon className={`h-6 w-6 ${method.highlight ? "text-accent-foreground" : "text-primary"}`} />
                </div>
                <h4 className="font-bold text-lg mb-3">{method.title}</h4>
                <p className={`text-sm leading-relaxed mb-4 ${method.highlight ? "text-accent-foreground/80" : "text-muted-foreground"}`}>
                  {method.desc}
                </p>
                <span className={`font-bold text-sm ${method.highlight ? "text-accent-foreground" : "text-primary"}`}>
                  {method.detail}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center text-muted-foreground text-sm font-medium tracking-wide uppercase mb-6">
              <span className="text-primary mr-2 text-xl leading-none">•</span>
              Common Questions
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold">Frequently Asked.</h2>
          </div>

          <div className="divide-y divide-border/60">
            {FAQ.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="py-8"
              >
                <h4 className="text-xl font-bold mb-3">{item.question}</h4>
                <p className="text-muted-foreground leading-relaxed">{item.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#111111] text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">See the Impact We're Making.</h2>
          <p className="text-white/70 text-lg mb-10">Find out how this simple process is transforming livelihoods across rural Ghana.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="accent" className="rounded-full" asChild>
              <Link href="/impact">View Our Impact <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full border-white text-white hover:bg-white hover:text-foreground" asChild>
              <Link href="/get-involved">Get Involved</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
