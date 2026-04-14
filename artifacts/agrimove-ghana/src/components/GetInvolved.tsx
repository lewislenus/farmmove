import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { fadeUp, scaleIn, sectionStagger, viewport } from "@/lib/motion";

const options = [
  {
    title: "Donate",
    description:
      "Fund fuel, vehicle upkeep, and more daily trips so farmers are not forced to absorb transport costs on their own.",
    cta: "Make a Donation",
    href: "/donate",
    highlighted: true,
  },
  {
    title: "Partner",
    description:
      "Work with AgriMove through route sponsorship, fleet support, or operational collaboration that expands farmer transport responsibly.",
    cta: "Become a Partner",
    href: "/get-involved#partner",
  },
  {
    title: "Volunteer",
    description:
      "Support community coordination, donor communication, and on-the-ground logistics where practical follow-through matters most.",
    cta: "Join the Team",
    href: "/get-involved#volunteer",
  },
];

export function GetInvolved() {
  return (
    <section id="get-involved" className="w-full border-t border-border/50 bg-[hsl(var(--card)/0.88)] py-12 shadow-[var(--shadow)] lg:py-16">
      <motion.div
        variants={sectionStagger}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="mx-auto w-full max-w-[1600px] px-6 py-2 sm:px-8 lg:px-10"
      >
        <motion.div variants={fadeUp} className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-3 text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
            <span className="h-2.5 w-2.5 rounded-full bg-accent" />
            Join the movement
          </div>
          <h2 className="text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl lg:text-[3.4rem]">
            Support the service that gets farmers to and from the farm.
          </h2>
          <p className="mt-6 text-base leading-8 text-muted-foreground sm:text-lg">
            This mission depends on people and partners who care about practical
            infrastructure. Help keep vehicles moving, pickups organised, and
            farm access open.
          </p>
        </motion.div>

        <motion.div variants={sectionStagger} className="mt-12 grid gap-4 md:grid-cols-3">
          {options.map((option, index) => (
            <motion.div
              key={option.title}
              variants={scaleIn}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className={
                option.highlighted
                  ? "flex min-h-[320px] flex-col rounded-[1.9rem] bg-accent p-7 text-accent-foreground shadow-[var(--shadow-glow)]"
                  : "flex min-h-[320px] flex-col rounded-[1.9rem] border border-border/70 bg-secondary/65 p-7"
              }
            >
              <div className="ml-auto flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-black/5">
                <ArrowUpRight className="h-4 w-4" />
              </div>
              <h3 className="mt-12 text-2xl font-semibold">{option.title}</h3>
              <p
                className={
                  option.highlighted
                    ? "mt-4 flex-1 text-sm leading-7 text-accent-foreground/72"
                    : "mt-4 flex-1 text-sm leading-7 text-muted-foreground"
                }
              >
                {option.description}
              </p>
              <Button
                variant={option.highlighted ? "default" : "outline"}
                className={
                  option.highlighted
                    ? "mt-8 w-full bg-[hsl(var(--primary))] text-primary-foreground hover:bg-[hsl(var(--primary)/0.92)]"
                    : "mt-8 w-full"
                }
                asChild
              >
                <Link href={option.href}>{option.cta}</Link>
              </Button>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
