import { Leaf, Mail, MapPin, Newspaper, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { contactDetails, quickActions, siteLinks } from "@/lib/site";
import { fadeUp, fadeUpFast, sectionStagger, viewport } from "@/lib/motion";

export function Footer() {
  return (
    <footer className="w-full border-t border-border/50 bg-[hsl(var(--card)/0.84)] py-12 shadow-[var(--shadow)] backdrop-blur-xl">
      <motion.div
        variants={sectionStagger}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="mx-auto w-full max-w-[1600px] px-6 py-2 sm:px-8 lg:px-10"
      >
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.15fr_0.8fr_1fr]">
          <motion.div variants={fadeUp}>
            <Link href="/" className="group flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-accent-foreground transition-transform group-hover:scale-105">
                <Leaf className="h-5 w-5" />
              </div>
              <div>
                <div className="font-display text-2xl font-semibold tracking-tight text-foreground">
                  AgriMove
                </div>
                <div className="text-sm text-muted-foreground">To and from the farm, without the transport barrier.</div>
              </div>
            </Link>

            <p className="mt-6 max-w-md text-sm leading-7 text-muted-foreground">
              AgriMove Ghana keeps farmer transport practical, coordinated, and
              free for people who would otherwise struggle to reach the farm
              and return home consistently.
            </p>

            <div className="mt-6 flex gap-3">
              {quickActions.map((action) => {
                const Icon =
                  action.kind === "email"
                    ? Mail
                    : action.kind === "phone"
                      ? Phone
                      : MapPin;

                return (
                  <a
                    key={action.label}
                    href={action.href}
                    target={action.kind === "map" ? "_blank" : undefined}
                    rel={action.kind === "map" ? "noreferrer" : undefined}
                    aria-label={action.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-border/80 bg-secondary/70 text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent hover:text-accent-foreground"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.div variants={fadeUpFast}>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Explore
            </h3>
            <ul className="mt-6 space-y-4 text-sm">
              {siteLinks.nav.slice(1).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex transition-colors duration-300 hover:translate-x-1 hover:text-foreground text-foreground/78"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/media"
                  className="inline-flex items-center gap-2 text-foreground/78 transition-all duration-300 hover:translate-x-1 hover:text-foreground"
                >
                  <Newspaper className="h-4 w-4" />
                  Press & Media
                </Link>
              </li>
            </ul>
          </motion.div>

          <motion.div variants={fadeUpFast}>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Contact
            </h3>
            <ul className="mt-6 space-y-4 text-sm">
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-foreground" />
                <a
                  href={contactDetails.mapHref}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-all duration-300 hover:translate-x-1 hover:text-foreground"
                >
                  {contactDetails.address}
                </a>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone className="h-5 w-5 shrink-0 text-foreground" />
                <a
                  href={contactDetails.phoneHref}
                  className="transition-all duration-300 hover:translate-x-1 hover:text-foreground"
                >
                  {contactDetails.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail className="h-5 w-5 shrink-0 text-foreground" />
                <a
                  href={`mailto:${contactDetails.email}`}
                  className="transition-all duration-300 hover:translate-x-1 hover:text-foreground"
                >
                  {contactDetails.email}
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div variants={fadeUpFast} className="mt-10 flex flex-col gap-4 border-t border-border/70 pt-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} AgriMove Ghana. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            {siteLinks.legal.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-all duration-300 hover:-translate-y-0.5 hover:text-foreground"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
}
