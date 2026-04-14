import { motion } from "framer-motion";
import {
  fadeRight,
  fadeUp,
  scaleIn,
  sectionStagger,
  viewport,
} from "@/lib/motion";

const steps = [
  {
    number: "01",
    title: "Ride request",
    description:
      "Farmers, cooperatives, and community agents request transport through simple local channels using the day, time, and pickup point needed.",
  },
  {
    number: "02",
    title: "Route planning",
    description:
      "The logistics team groups nearby requests so each trip serves more farmers while staying practical for early departures and return journeys.",
  },
  {
    number: "03",
    title: "Trip to the farm",
    description:
      "Drivers pick farmers up from agreed community points and get them to the farm without the usual cash drain or uncertainty.",
  },
  {
    number: "04",
    title: "Return journey",
    description:
      "At the end of the workday, the service helps farmers return from the farm with the same reliability that got them there.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="w-full border-t border-border/50 bg-secondary/80 py-12 shadow-[var(--shadow)] lg:py-16">
      <motion.div
        variants={sectionStagger}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="mx-auto w-full max-w-[1600px] px-6 py-2 sm:px-8 lg:px-10"
      >
        <div className="mb-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">
          <motion.div variants={fadeUp}>
            <div className="mb-5 inline-flex items-center gap-3 text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
              <span className="h-2.5 w-2.5 rounded-full bg-accent" />
              Simple process
            </div>
            <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl lg:text-[3.5rem]">
              A calmer transport system for a more predictable farming day.
            </h2>
          </motion.div>
          <motion.p variants={fadeRight} className="text-base leading-8 text-muted-foreground sm:text-lg">
            The service is intentionally lightweight for farmers. Requests stay
            easy, coordination stays local, and every trip is built to make it
            easier for farmers to reach the farm and return home.
          </motion.p>
        </div>

        <motion.div variants={sectionStagger} className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              variants={scaleIn}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="rounded-[1.9rem] border border-white/45 bg-[hsl(var(--card)/0.84)] p-7 shadow-[var(--shadow-sm)] backdrop-blur-xl"
            >
              <div className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground/70">
                {step.number}
              </div>
              <h3 className="mt-10 text-2xl font-semibold">{step.title}</h3>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
