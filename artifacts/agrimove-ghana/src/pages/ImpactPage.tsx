import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  ArrowRight,
  ArrowUpRight,
  TrendingUp,
  Sprout,
  DollarSign,
  Globe,
  Leaf,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const MAIN_STATS = [
  { value: "2–5 km", label: "Daily Walk", suffix: "The distance many farmers travel on foot" },
  { value: "1st", label: "Pilot Region", suffix: "Starting in the Eastern Region" },
  {
    value: "GHS 0",
    label: "Cost to Farmers",
    suffix: "Free transport, always",
  },
  {
    value: "100%",
    label: "Community-Led",
    suffix: "Routes designed with farmers",
    highlighted: true,
  },
];

const DEEP_STATS = [
  {
    icon: TrendingUp,
    title: "The Problem",
    stat: "2–5 km",
    desc: "Many smallholder farmers in Ghana walk this distance daily just to reach their farms — before the workday even begins.",
    highlighted: false,
  },
  {
    icon: Sprout,
    title: "Our Approach",
    stat: "Pilot",
    desc: "We're starting with community-designed routes in the Eastern Region, built from direct conversations with farmers and local leaders.",
    highlighted: true,
  },
  {
    icon: DollarSign,
    title: "Cost to Farmers",
    stat: "GHS 0",
    desc: "Our transport service is and will always be completely free for farmers. No hidden costs, no conditions.",
    highlighted: false,
  },
  {
    icon: Globe,
    title: "Our Goal",
    stat: "National",
    desc: "We aim to expand free farmer transport across Ghana — but we're starting small, learning, and building trust first.",
    highlighted: false,
  },
];

const STORIES = [
  {
    region: "Eastern Region",
    crop: "Tomatoes",
    income_before: "Long daily walk",
    income_after: "Reliable pickup",
    image:
      "https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&q=80&w=800",
    quote:
      "I walk over 3 kilometers to my farm every morning. If there was a ride that came on time, I could start work earlier and spend less energy just getting there.",
    name: "Yaw Acheampong",
  },
  {
    region: "Ashanti Region",
    crop: "Yams & Plantain",
    income_before: "Costly trotro fares",
    income_after: "Free transport",
    image:
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=80&w=800",
    quote:
      "Transport costs eat into what I earn from the farm. A free ride to and from work would mean that money stays with my family instead.",
    name: "Akosua Frimpong",
  },
];

const SDGS = [
  {
    number: "SDG 1",
    label: "No Poverty",
    icon: Users,
    desc: "Reducing transport costs so more of a farmer's income stays with their family.",
  },
  {
    number: "SDG 2",
    label: "Zero Hunger",
    icon: Sprout,
    desc: "Helping farmers reach the farm consistently to support more stable food production.",
  },
  {
    number: "SDG 8",
    label: "Decent Work",
    icon: TrendingUp,
    desc: "Building dignified, accessible livelihoods in rural communities.",
  },
  {
    number: "SDG 13",
    label: "Climate Action",
    icon: Leaf,
    desc: "Shared routes designed to reduce per-trip emissions as we scale.",
  },
];

export default function ImpactPage() {
  return (
    <div className="min-h-screen bg-background w-full">
      <Navbar />

      <section className="relative h-[70vh] min-h-[500px] flex items-end overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=2000"
          alt="Farming community"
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
              Real Results
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white leading-tight mb-4 max-w-3xl">
              Our Impact.
            </h1>
            <p className="text-white/75 text-lg max-w-xl leading-relaxed">
              Every trip we make means more time on the farm, less money lost
              to transport, and a stronger foundation for each farming
              household.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-12 items-end mb-20">
            <div className="flex-1">
              <div className="inline-flex items-center text-muted-foreground text-sm font-medium tracking-wide uppercase mb-6">
                <span className="text-primary mr-2 text-xl leading-none">*</span>
                The Numbers
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight">
                Delivering Real Results.
              </h2>
            </div>
            <div className="flex-1">
              <p className="text-lg text-muted-foreground max-w-xl">
                Numbers only tell part of the story. Behind every statistic is
                a farmer who was able to build a more secure future because
                dependable transport made farm work easier to sustain.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MAIN_STATS.map((stat, idx) => (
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
                <p className="text-xl font-bold mb-2">{stat.label}</p>
                <p
                  className={`text-sm ${
                    stat.highlighted
                      ? "text-accent-foreground/70"
                      : "text-muted-foreground"
                  }`}
                >
                  {stat.suffix}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative h-64 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=2000"
          alt="Ghana landscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <p className="text-white text-2xl md:text-3xl font-display font-bold text-center px-4">
            "Every farmer who can reach the farm reliably gains ground."
          </p>
        </div>
      </section>

      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center text-muted-foreground text-sm font-medium tracking-wide uppercase mb-6">
              <span className="text-primary mr-2 text-xl leading-none">*</span>
              Deeper Dive
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Beyond the Numbers.
            </h2>
            <p className="text-muted-foreground text-lg">
              A closer look at the direct outcomes dependable farmer transport
              creates.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DEEP_STATS.map((story, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`rounded-[2rem] p-8 border ${
                  story.highlighted
                    ? "bg-accent border-accent text-accent-foreground"
                    : "bg-card border-border/40 hover:border-border"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 ${
                    story.highlighted ? "bg-black/10" : "bg-primary/10"
                  }`}
                >
                  <story.icon
                    className={`h-6 w-6 ${
                      story.highlighted
                        ? "text-accent-foreground"
                        : "text-primary"
                    }`}
                  />
                </div>
                <p
                  className={`text-4xl font-display font-bold mb-2 ${
                    story.highlighted
                      ? "text-accent-foreground"
                      : "text-foreground"
                  }`}
                >
                  {story.stat}
                </p>
                <h4 className="font-bold text-lg mb-2">{story.title}</h4>
                <p
                  className={`text-sm leading-relaxed ${
                    story.highlighted
                      ? "text-accent-foreground/80"
                      : "text-muted-foreground"
                  }`}
                >
                  {story.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <div className="inline-flex items-center text-muted-foreground text-sm font-medium tracking-wide uppercase mb-6">
                <span className="text-primary mr-2 text-xl leading-none">*</span>
                Field Stories
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold">
                The faces behind the data.
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {STORIES.map((story, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <div className="relative h-72 rounded-3xl overflow-hidden mb-6">
                  <img
                    src={story.image}
                    alt={story.region}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent p-8 flex flex-col justify-end">
                    <div className="absolute top-6 right-6 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md">
                      <ArrowUpRight className="h-5 w-5 text-white" />
                    </div>
                    <p className="text-white/70 text-xs font-medium uppercase tracking-wide">
                      {story.region} | {story.crop}
                    </p>
                    <p className="text-white font-bold text-xl mt-1">
                      {story.name}
                    </p>
                  </div>
                </div>

                <blockquote className="text-xl font-light text-muted-foreground leading-relaxed mb-6 border-l-2 border-accent pl-5">
                  "{story.quote}"
                </blockquote>

                <div className="flex gap-6">
                  <div className="bg-secondary rounded-2xl px-5 py-3">
                    <p className="text-xs text-muted-foreground font-medium mb-0.5">
                      Before AgriMove
                    </p>
                    <p className="font-bold text-foreground">
                      {story.income_before}
                    </p>
                  </div>
                  <div className="bg-accent rounded-2xl px-5 py-3">
                    <p className="text-xs text-accent-foreground/70 font-medium mb-0.5">
                      After AgriMove
                    </p>
                    <p className="font-bold text-accent-foreground">
                      {story.income_after}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center text-muted-foreground text-sm font-medium tracking-wide uppercase mb-6">
              <span className="text-primary mr-2 text-xl leading-none">*</span>
              Global Alignment
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Contributing to the SDGs.
            </h2>
            <p className="text-muted-foreground text-lg">
              Our work directly supports the United Nations Sustainable
              Development Goals.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SDGS.map((sdg, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-card rounded-[2rem] p-8 border border-border/40 hover:border-border transition-colors"
              >
                <span className="inline-block text-xs font-bold text-accent-foreground bg-accent px-3 py-1 rounded-full mb-4">
                  {sdg.number}
                </span>
                <h4 className="font-bold text-lg mb-3">{sdg.label}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {sdg.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">
            Help Us Grow This Transport Network.
          </h2>
          <p className="text-white/75 text-lg mb-10">
            Your donation or partnership directly adds more farmers to our
            transport network.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="accent" className="rounded-full font-bold" asChild>
              <Link href="/donate">
                Support the Mission <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-white text-white hover:bg-white hover:text-foreground"
              asChild
            >
              <Link href="/about">Read Our Story</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
