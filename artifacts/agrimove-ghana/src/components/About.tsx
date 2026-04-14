import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { cn } from "@/lib/utils";
import {
  fadeLeft,
  fadeRight,
  fadeUp,
  fadeUpFast,
  scaleIn,
  sectionStagger,
  viewport,
} from "@/lib/motion";

const tabs = [
  {
    id: "about",
    label: "About Us",
    eyebrow: "Who we are at AgriMove Ghana",
    title:
      "With transport experience and local partnerships, we help farmers avoid the long daily walk to the farm and return home with less strain.",
    description:
      "AgriMove Ghana was built around a simple truth: farming suffers when farmers must walk 2 to 5 kilometers every day just to reach the land they work. We coordinate community agents, shared rides, and donor support so rural farmers can get to and from their farms with greater ease.",
    cta: "Learn More",
    cards: [
      {
        type: "image" as const,
        image:
          "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?auto=format&fit=crop&q=80&w=900",
        alt: "Farmer working a crop field",
      },
      {
        type: "stat" as const,
        value: "10+",
        title: "Years of local transport learning",
        copy:
          "We keep refining routes and pickup timing so farmers are not left to manage long daily walks on their own.",
        tone: "soft" as const,
      },
      {
        type: "image" as const,
        image:
          "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&q=80&w=900",
        alt: "Farmland prepared for the growing season",
      },
      {
        type: "stat" as const,
        value: "85%",
        title: "Partner confidence rate",
        copy:
          "Donors and volunteers stay engaged because they can see direct, visible impact in each farmer trip we support.",
        tone: "accent" as const,
      },
    ],
  },
  {
    id: "journey",
    label: "Journey",
    eyebrow: "How the model keeps evolving",
    title:
      "We started with practical field visits and kept building around one urgent need: too many farmers were walking 2 to 5 kilometers daily to reach the farm.",
    description:
      "Our team works around early departures, road conditions, and the real rhythms of farm work. Each route taught us where the longest walks happen, which villages need repeat service, and how to coordinate rides with more consistency.",
    cta: "See How It Works",
    cards: [
      {
        type: "stat" as const,
        value: "12",
        title: "Communities connected",
        copy:
          "Coverage grows in places where farmers are still covering long distances on foot just to start the day.",
        tone: "soft" as const,
      },
      {
        type: "image" as const,
        image:
          "https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&q=80&w=900",
        alt: "Farm route through a rural community",
      },
      {
        type: "stat" as const,
        value: "4-step",
        title: "Ride coordination flow",
        copy:
          "Requests, route planning, pickup, and return trips stay visible to farmers and partners.",
        tone: "accent" as const,
      },
      {
        type: "image" as const,
        image:
          "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=900",
        alt: "Field workers at sunrise",
      },
    ],
  },
  {
    id: "vision",
    label: "Vision",
    eyebrow: "What long-term success looks like",
    title:
      "We want rural transport to feel dependable, affordable, and close enough that no farmer is forced to miss time on the farm because a ride never comes.",
    description:
      "The long view is a transport network that strengthens rural livelihoods, gives farmers more control over their schedules, and makes farm access less dependent on luck or costly private transport.",
    cta: "View Impact",
    cards: [
      {
        type: "image" as const,
        image:
          "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&q=80&w=900",
        alt: "Rows of crops in sunlight",
      },
      {
        type: "stat" as const,
        value: "30%",
        title: "Lower transport burden",
        copy:
          "Shared, organised trips reduce the stress and cost farmers carry just to get to work on the land.",
        tone: "soft" as const,
      },
      {
        type: "image" as const,
        image:
          "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=900",
        alt: "Golden farm landscape",
      },
      {
        type: "stat" as const,
        value: "100%",
        title: "Free transport access",
        copy:
          "Removing the transport fee keeps the model focused on farmer outcomes, not extra financial burden.",
        tone: "accent" as const,
      },
    ],
  },
  {
    id: "mission",
    label: "Mission",
    eyebrow: "What drives the work daily",
    title:
      "Every trip is designed to cut down the long walk to the farm, protect farmer time, and prove that dignified rural transport can scale.",
    description:
      "Our mission starts with helping farmers avoid the 2 to 5 kilometer daily walk that still defines farm access for many households. From there, we help farming households save money, protect working hours, and build more stability around each season.",
    cta: "Get Involved",
    cards: [
      {
        type: "stat" as const,
        value: "Pilot",
        title: "First routes in development",
        copy:
          "We're building our first transport routes with farming communities in the Eastern Region.",
        tone: "accent" as const,
      },
      {
        type: "image" as const,
        image:
          "https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?auto=format&fit=crop&q=80&w=900",
        alt: "Hands ready for farm work",
      },
      {
        type: "stat" as const,
        value: "24/7",
        title: "Community-led coordination",
        copy:
          "Local communication channels help the team plan rides around real farm schedules instead of assumptions.",
        tone: "soft" as const,
      },
      {
        type: "image" as const,
        image:
          "https://images.unsplash.com/photo-1461354464878-ad92f492a5a0?auto=format&fit=crop&q=80&w=900",
        alt: "Field basket in a farming community",
      },
    ],
  },
];

const tabLinks: Record<string, string> = {
  about: "/about",
  journey: "/how-it-works",
  vision: "/impact",
  mission: "/get-involved",
};

export function About() {
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const activeContent = useMemo(
    () => tabs.find((tab) => tab.id === activeTab) ?? tabs[0],
    [activeTab],
  );

  return (
    <section id="about" className="w-full border-t border-border/50 bg-[hsl(var(--card)/0.84)] py-12 shadow-[var(--shadow)] backdrop-blur-xl lg:py-16">
      <motion.div
        variants={sectionStagger}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="mx-auto w-full max-w-[1600px] px-6 py-2 sm:px-8 lg:px-10"
      >
        <motion.div variants={fadeUpFast} className="mb-12 flex flex-wrap gap-3 border-b border-border/70 pb-6">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300",
                activeTab === tab.id
                  ? "border-accent bg-accent text-accent-foreground shadow-[var(--shadow-glow)]"
                  : "border-border bg-background/80 text-foreground/78 hover:border-foreground/18 hover:bg-secondary",
              )}
            >
              {tab.label}
            </motion.button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeContent.id}
            variants={sectionStagger}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <div className="grid gap-12 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-16">
              <motion.div variants={fadeLeft} className="pt-2">
                <div className="inline-flex items-center gap-3 text-sm font-medium text-muted-foreground">
                  <span className="h-2.5 w-2.5 rounded-full bg-foreground" />
                  {activeContent.eyebrow}
                </div>
              </motion.div>

              <motion.div variants={fadeRight}>
                <motion.h2 variants={fadeUp} className="max-w-4xl text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl lg:text-[3.65rem]">
                  {activeContent.title}
                </motion.h2>

                <motion.p variants={fadeUpFast} className="mt-7 max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
                  {activeContent.description}
                </motion.p>

                <Button variant="outline" size="lg" className="mt-9" asChild>
                  <Link href={tabLinks[activeContent.id]}>{activeContent.cta}</Link>
                </Button>

                <motion.div
                  variants={sectionStagger}
                  className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4"
                >
                  {activeContent.cards.map((card, index) =>
                    card.type === "image" ? (
                      <motion.div
                        key={`${activeContent.id}-image-${index}`}
                        variants={scaleIn}
                        whileHover={{ y: -6 }}
                        className="group relative min-h-[260px] overflow-hidden rounded-[1.8rem]"
                      >
                        <motion.img
                          src={card.image}
                          alt={card.alt}
                          whileHover={{ scale: 1.08 }}
                          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full w-full object-cover"
                        />
                        <motion.div
                          className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(17,22,11,0.34))]"
                          whileHover={{ opacity: 0.85 }}
                        />
                      </motion.div>
                    ) : (
                      <motion.div
                        key={`${activeContent.id}-stat-${index}`}
                        variants={scaleIn}
                        whileHover={{ y: -6 }}
                        className={cn(
                          "relative flex min-h-[260px] flex-col justify-between rounded-[1.8rem] p-6",
                          card.tone === "accent"
                            ? "bg-accent text-accent-foreground shadow-[var(--shadow-glow)]"
                            : "border border-border/70 bg-secondary text-foreground",
                        )}
                      >
                        <motion.div
                          whileHover={{ rotate: -8, scale: 1.05 }}
                          className="ml-auto flex h-10 w-10 items-center justify-center rounded-full border border-black/12 bg-black/5"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </motion.div>
                        <div>
                          <div className="text-5xl font-semibold tracking-[-0.05em]">
                            {card.value}
                          </div>
                          <h3 className="mt-4 text-xl font-semibold leading-snug">
                            {card.title}
                          </h3>
                          <p
                            className={cn(
                              "mt-4 text-sm leading-7",
                              card.tone === "accent"
                                ? "text-accent-foreground/76"
                                : "text-muted-foreground",
                            )}
                          >
                            {card.copy}
                          </p>
                        </div>
                      </motion.div>
                    ),
                  )}
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
