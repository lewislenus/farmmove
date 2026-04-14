import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowUpRight, ArrowRight, Heart, Users, Globe2, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "about", label: "About Us" },
  { id: "mission", label: "Mission" },
  { id: "vision", label: "Vision" },
];

const TAB_CONTENT = {
  about: {
    heading:
      "With years of dedication to rural transport, we're committed to helping Ghanaian farmers avoid the long daily walk to their farms and return home with less strain.",
    body:
      "AgriMove Ghana was founded on a simple truth: the problem was not the farming, it was getting there. Many smallholder farmers across rural Ghana walk between 2 to 5 kilometers daily just to reach their farms. We exist to close that gap, providing free, reliable rides to and from the farm.",
  },
  mission: {
    heading:
      "Our mission is to eliminate the transport barrier that turns a farming day into a 2 to 5 kilometer walk before the work even starts.",
    body:
      "We operate a free transport service for rural farming communities across Ghana. By removing the cost and uncertainty of daily travel, we help farmers keep more of their income and invest more of their energy in the work that matters.",
  },
  vision: {
    heading:
      "A Ghana where no farmer misses the farm because transport failed them.",
    body:
      "We envision a future where every smallholder farmer across West Africa has reliable, free access to transport to and from the farm, and where rural communities can build sustainable wealth across generations.",
  },
};

const TEAM = [
  {
    name: "Abena Owusu",
    role: "Executive Director",
    image:
      "https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&q=80&w=400&h=400",
    bio: "Former logistics director with 15 years in West African supply chains.",
  },
  {
    name: "Kofi Mensah",
    role: "Head of Operations",
    image:
      "https://images.unsplash.com/photo-1531125211993-9c8644ed1144?auto=format&fit=crop&q=80&w=400&h=400",
    bio: "Agricultural economist passionate about smallholder farmer empowerment.",
  },
  {
    name: "Ama Darko",
    role: "Community Relations",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400&h=400",
    bio: "Raised in a farming family in the Ashanti Region, building trust with communities.",
  },
];

const VALUES = [
  {
    icon: Heart,
    title: "Farmer-First",
    desc: "Every decision we make puts the wellbeing of farmers above all else.",
  },
  {
    icon: Users,
    title: "Community-Led",
    desc: "We build routes with local communities, not around them.",
  },
  {
    icon: Globe2,
    title: "Sustainable Impact",
    desc: "We build transport systems that can support rural work for the long term.",
  },
  {
    icon: Sprout,
    title: "Zero Cost Always",
    desc: "Our transport service will always be completely free for farmers.",
  },
];

const TESTIMONIALS = [
  {
    name: "Kwame Osei",
    role: "Tomato Farmer, Eastern Region",
    quote:
      "Before AgriMove, just reaching my farm could take too much money and too much time. Now, the ride comes for us and I can work a full day without that stress.",
    image:
      "https://images.unsplash.com/photo-1531125211993-9c8644ed1144?auto=format&fit=crop&q=80&w=400&h=400",
  },
  {
    name: "Aba Mensah",
    role: "Yam Cultivator, Ashanti Region",
    quote:
      "The free transport is a miracle. The money I save on daily travel now goes to paying my children's school fees. The drivers are always on time.",
    image:
      "https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&q=80&w=400&h=400",
  },
];

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState("about");
  const content = TAB_CONTENT[activeTab as keyof typeof TAB_CONTENT];

  return (
    <div className="min-h-screen bg-background w-full">
      <Navbar />

      <section className="relative h-[70vh] min-h-[500px] flex items-end overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=80&w=2000"
          alt="Farmers in the field"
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
              Our Story
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white leading-tight mb-4 max-w-3xl">
              About AgriMove Ghana.
            </h1>
            <p className="text-white/75 text-lg max-w-xl leading-relaxed">
              We started with a simple observation: many hardworking farmers in
              Ghana were walking 2 to 5 kilometers daily just to reach their
              farms.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-16 border-b border-border/40 pb-6">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "px-6 py-2.5 text-sm font-semibold rounded-full transition-all duration-300",
                  activeTab === tab.id
                    ? "bg-accent text-accent-foreground"
                    : "bg-white border border-border text-foreground hover:bg-secondary",
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-[1fr_2fr] gap-16 items-start">
            <div className="pt-2">
              <div className="inline-flex items-center text-muted-foreground text-sm font-medium tracking-wide uppercase">
                <span className="text-primary mr-2 text-xl leading-none">*</span>
                Who We Are at AgriMove Ghana
              </div>
            </div>

            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold leading-tight mb-8">
                {content.heading}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-2xl">
                {content.body}
              </p>
              <Button variant="outline" size="lg" className="rounded-full" asChild>
                <Link href="/get-involved">
                  Get Involved <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>

              <div className="grid sm:grid-cols-2 gap-6 mt-16">
                <div className="relative h-64 rounded-3xl overflow-hidden group">
                  <img
                    src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=80&w=800"
                    alt="Farm community"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/45 p-8 flex flex-col justify-end text-white">
                    <div className="absolute top-6 right-6 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md">
                      <ArrowUpRight className="h-5 w-5" />
                    </div>
                    <h4 className="text-4xl font-display font-bold mb-1">Pilot</h4>
                    <p className="text-white/80 text-sm font-medium">
                      First Routes Underway
                    </p>
                  </div>
                </div>

                <div className="relative h-64 rounded-3xl bg-accent p-8 flex flex-col justify-end text-accent-foreground group overflow-hidden">
                  <div className="absolute top-6 right-6 w-10 h-10 bg-black/10 rounded-full flex items-center justify-center">
                    <ArrowUpRight className="h-5 w-5" />
                  </div>
                  <h4 className="text-4xl font-display font-bold mb-1">2–5 km</h4>
                  <p className="text-accent-foreground/80 text-sm font-medium">
                    Daily Walk for Farmers
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-12 items-end mb-16">
            <div className="flex-1">
              <div className="inline-flex items-center text-muted-foreground text-sm font-medium tracking-wide uppercase mb-6">
                <span className="text-primary mr-2 text-xl leading-none">*</span>
                What Drives Us
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight">
                Our Core Values.
              </h2>
            </div>
            <p className="flex-1 text-muted-foreground text-lg max-w-md">
              These principles guide every route we plan, every vehicle we
              dispatch, and every partnership we form.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="bg-card rounded-[2rem] p-8 border border-border/40 hover:border-border transition-colors"
              >
                <div className="w-12 h-12 rounded-2xl bg-accent/20 flex items-center justify-center mb-6">
                  <value.icon className="h-6 w-6 text-accent-foreground" />
                </div>
                <h4 className="text-xl font-bold mb-3">{value.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center text-muted-foreground text-sm font-medium tracking-wide uppercase mb-6">
              <span className="text-primary mr-2 text-xl leading-none">*</span>
              The People
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold">
              Meet the Team.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {TEAM.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <div className="relative h-72 rounded-3xl overflow-hidden mb-5">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-white font-bold text-lg">{member.name}</p>
                    <p className="text-white/70 text-sm">{member.role}</p>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#111111] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center text-white/50 text-sm font-medium tracking-wide uppercase mb-6">
                <span className="text-accent mr-2 text-xl leading-none">*</span>
                Voices from the Farm
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold">
                Hear from our farmers.
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-[2rem] p-10"
              >
                <p className="text-2xl text-white/90 leading-relaxed font-light mb-12">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-white font-bold">{t.name}</p>
                    <p className="text-white/50 text-sm">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background border-t border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Want to be part of the story?
          </h2>
          <p className="text-muted-foreground text-lg mb-10">
            Join us as a volunteer, partner, or donor and help us build
            free, reliable transport for rural farmers in Ghana.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="accent" className="rounded-full" asChild>
              <Link href="/get-involved">
                Get Involved <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full" asChild>
              <Link href="/how-it-works">See How It Works</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
