import { type FormEvent, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  HeartHandshake,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Star,
  UserCheck,
} from "lucide-react";
import { Link } from "wouter";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { createMailtoUrl } from "@/lib/mailto";
import { contactDetails } from "@/lib/site";

const contactInfo = [
  {
    icon: Mail,
    label: "Email Us",
    value: contactDetails.email,
    href: `mailto:${contactDetails.email}`,
  },
  {
    icon: Phone,
    label: "Call Us",
    value: contactDetails.phoneDisplay,
    href: contactDetails.phoneHref,
  },
  {
    icon: MapPin,
    label: "Our Office",
    value: "12 Independence Ave, Accra, Ghana",
    href: contactDetails.mapHref,
  },
];

const ways = [
  {
    id: "donate",
    icon: HeartHandshake,
    title: "Donate",
    badge: "Most Needed",
    desc:
      "Your contribution directly fuels our vehicles. Just $50 helps cover the fuel for farmer pickups and return trips on a busy route day.",
    cta: "Make a Donation",
    highlighted: true,
    impact: "$50 = transport support for a busy route day",
    href: "/donate",
  },
  {
    id: "partner",
    icon: Building2,
    title: "Partner With Us",
    badge: "Corporate",
    desc:
      "Are you a corporate entity, NGO, or transport company? Partner with us to scale farmer access through fleet donations or operational support.",
    cta: "Become a Partner",
    highlighted: false,
    impact: "Fleet donations • Sponsorships • In-kind support",
    href: "#contact",
  },
  {
    id: "volunteer",
    icon: UserCheck,
    title: "Volunteer",
    badge: "Skills-Based",
    desc:
      "Join our community team. We need coordinators, community liaisons, and drivers to help manage our growing farmer transport network.",
    cta: "Join the Team",
    highlighted: false,
    impact: "Drivers • Coordinators • Community liaisons",
    href: "#contact",
  },
];

const donorTiers = [
  {
    tier: "Seed Donor",
    tierId: "seed" as const,
    amount: "Up to $499",
    perks: ["Acknowledgement on website", "Quarterly impact update"],
    color: "bg-secondary border-border/40",
  },
  {
    tier: "Growth Donor",
    tierId: "growth" as const,
    amount: "$500 - $4,999",
    perks: ["Named vehicle dedication", "Annual impact report", "All Seed perks"],
    color: "bg-accent border-accent",
    highlight: true,
  },
  {
    tier: "Network Partner",
    tierId: "network" as const,
    amount: "$5,000+",
    perks: [
      "Co-branded vehicle",
      "Field visit invitation",
      "Board briefings",
      "All Growth perks",
    ],
    color: "bg-secondary border-border/40",
  },
];

export default function GetInvolvedPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleMessageSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formElement = event.currentTarget;

    const form = new FormData(formElement);
    const firstName = String(form.get("firstName") ?? "").trim();
    const lastName = String(form.get("lastName") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const organisation = String(form.get("organisation") ?? "").trim();
    const interest = String(form.get("interest") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();

    if (!firstName || !lastName || !email || !message) {
      toast({
        title: "Missing details",
        description:
          "Please fill in your name, email, and message before submitting.",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          organisation: organisation || null,
          interest: interest || null,
          message,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit inquiry");
      }

      toast({
        title: "Message Sent",
        description: "Thank you for reaching out! We'll be in touch soon.",
      });
      
      formElement.reset();
    } catch (error) {
      console.error(error);
      toast({
        title: "Submission Error",
        description: "Failed to send message. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-background">
      <Navbar />

      <section className="relative flex h-[70vh] min-h-[500px] items-end overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=2000"
          alt="Community volunteers"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="mb-6 inline-flex items-center rounded-full border border-white/20 bg-white/15 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-md">
              Join the Movement
            </span>
            <h1 className="mb-4 max-w-3xl font-display text-5xl font-bold leading-tight text-white md:text-7xl">
              Get Involved.
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-white/75">
              Whether you donate, volunteer, or partner with us, every
              contribution helps us keep our vehicles moving and our farmers
              connected to their farms.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <div className="mb-6 inline-flex items-center text-sm font-medium uppercase tracking-wide text-muted-foreground">
              <span className="mr-2 text-xl leading-none text-primary">•</span>
              How You Can Help
            </div>
            <h2 className="mb-4 font-display text-4xl font-bold md:text-5xl">
              Three ways to make a difference.
            </h2>
            <p className="text-lg text-muted-foreground">
              AgriMove Ghana relies on the generosity of partners, donors, and
              volunteers to keep farmer transport running.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {ways.map((way, index) => (
              <motion.article
                key={way.id}
                id={way.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`flex flex-col rounded-[2rem] border p-10 ${
                  way.highlighted
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-border/40 bg-card hover:border-border"
                }`}
              >
                <div className="mb-6 flex items-start justify-between">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
                      way.highlighted ? "bg-black/10" : "bg-secondary"
                    }`}
                  >
                    <way.icon
                      className={`h-7 w-7 ${
                        way.highlighted
                          ? "text-accent-foreground"
                          : "text-primary"
                      }`}
                    />
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      way.highlighted
                        ? "bg-black/10 text-accent-foreground"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {way.badge}
                  </span>
                </div>
                <h3 className="mb-4 text-2xl font-bold">{way.title}</h3>
                <p
                  className={`mb-6 flex-1 text-sm leading-relaxed ${
                    way.highlighted
                      ? "text-accent-foreground/80"
                      : "text-muted-foreground"
                  }`}
                >
                  {way.desc}
                </p>
                <div
                  className={`mb-8 rounded-xl px-4 py-3 text-xs font-medium ${
                    way.highlighted ? "bg-black/10" : "bg-secondary"
                  }`}
                >
                  <span
                    className={
                      way.highlighted
                        ? "text-accent-foreground/80"
                        : "text-muted-foreground"
                    }
                  >
                    Impact: {way.impact}
                  </span>
                </div>
                <Button
                  variant={way.highlighted ? "default" : "outline"}
                  className={`w-full ${
                    way.highlighted
                      ? "bg-foreground text-background hover:bg-foreground/90"
                      : ""
                  }`}
                  asChild
                >
                  {way.href.startsWith("/") ? (
                    <Link href={way.href}>{way.cta}</Link>
                  ) : (
                    <a href={way.href}>{way.cta}</a>
                  )}
                </Button>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="donate-tiers" className="bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <div className="mb-6 inline-flex items-center text-sm font-medium uppercase tracking-wide text-muted-foreground">
              <span className="mr-2 text-xl leading-none text-primary">•</span>
              Donor Levels
            </div>
            <h2 className="mb-4 font-display text-4xl font-bold md:text-5xl">
              Choose your contribution level.
            </h2>
            <p className="text-lg text-muted-foreground">
              Every level of giving has a direct, measurable impact on the
              ground.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {donorTiers.map((tier, index) => (
              <motion.article
                key={tier.tier}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`rounded-[2rem] border p-10 ${tier.color} ${
                  tier.highlight ? "text-accent-foreground" : ""
                }`}
              >
                {tier.highlight && (
                  <div className="mb-4 flex items-center gap-2">
                    <Star className="h-4 w-4 fill-accent-foreground text-accent-foreground" />
                    <span className="text-sm font-bold text-accent-foreground">
                      Most Popular
                    </span>
                  </div>
                )}
                <h3 className="mb-2 text-2xl font-bold">{tier.tier}</h3>
                <p
                  className={`mb-8 font-display text-3xl font-bold ${
                    tier.highlight ? "text-accent-foreground" : "text-primary"
                  }`}
                >
                  {tier.amount}
                </p>
                <ul className="mb-10 space-y-3">
                  {tier.perks.map((perk) => (
                    <li
                      key={perk}
                      className={`flex items-center gap-3 text-sm ${
                        tier.highlight
                          ? "text-accent-foreground/90"
                          : "text-muted-foreground"
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          tier.highlight
                            ? "bg-black/10 text-accent-foreground"
                            : "bg-primary/10 text-primary"
                        }`}
                      >
                        ✓
                      </span>
                      {perk}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={tier.highlight ? "default" : "outline"}
                  className={`w-full ${
                    tier.highlight
                      ? "bg-foreground text-background hover:bg-foreground/90"
                      : ""
                  }`}
                  asChild
                >
                  <Link href={`/donate?tier=${tier.tierId}`}>Donate</Link>
                </Button>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-20 lg:grid-cols-2">
            <div>
              <div className="mb-6 inline-flex items-center text-sm font-medium uppercase tracking-wide text-muted-foreground">
                <span className="mr-2 text-xl leading-none text-primary">•</span>
                Contact
              </div>
              <h2 className="mb-6 font-display text-4xl font-bold md:text-5xl">
                Reach out to us.
              </h2>
              <p className="mb-12 text-lg leading-relaxed text-muted-foreground">
                Have a question about donations, partnerships, or volunteering?
                We would love to hear from you.
              </p>

              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    target={item.icon === MapPin ? "_blank" : undefined}
                    rel={item.icon === MapPin ? "noreferrer" : undefined}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="group flex items-center gap-5"
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-secondary transition-colors group-hover:bg-accent">
                      <item.icon className="h-6 w-6 text-foreground transition-colors group-hover:text-accent-foreground" />
                    </div>
                    <div>
                      <p className="mb-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        {item.label}
                      </p>
                      <p className="font-semibold text-foreground transition-colors group-hover:text-primary">
                        {item.value}
                      </p>
                    </div>
                  </motion.a>
                ))}
              </div>

              <a
                href={contactDetails.mapHref}
                target="_blank"
                rel="noreferrer"
                className="relative mt-12 block h-48 overflow-hidden rounded-3xl border border-border/40 bg-secondary"
              >
                <img
                  src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&q=80&w=800"
                  alt="Ghana map"
                  className="h-full w-full object-cover opacity-40"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="rounded-2xl bg-white/90 px-5 py-3 text-center backdrop-blur-sm">
                    <p className="text-sm font-bold text-foreground">
                      Accra, Ghana
                    </p>
                    <p className="text-xs text-muted-foreground">
                      12 Independence Ave
                    </p>
                  </div>
                </div>
              </a>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-[2rem] border border-border/40 bg-card p-10"
            >
              <h3 className="mb-2 font-display text-2xl font-bold">
                Send us a message
              </h3>
              <p className="mb-8 text-sm text-muted-foreground">
                We respond to all messages within 48 hours.
              </p>
              <form className="space-y-5" onSubmit={handleMessageSubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      First Name
                    </label>
                    <input
                      name="firstName"
                      type="text"
                      placeholder="Kwame"
                      className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm transition focus:outline-none focus:ring-2 focus:ring-accent/50"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Last Name
                    </label>
                    <input
                      name="lastName"
                      type="text"
                      placeholder="Mensah"
                      className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm transition focus:outline-none focus:ring-2 focus:ring-accent/50"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Email Address
                  </label>
                  <input
                    name="email"
                    type="email"
                    placeholder="kwame@example.com"
                    className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm transition focus:outline-none focus:ring-2 focus:ring-accent/50"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Organisation (optional)
                  </label>
                  <input
                    name="organisation"
                    type="text"
                    placeholder="Your company or NGO"
                    className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm transition focus:outline-none focus:ring-2 focus:ring-accent/50"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    I'm interested in...
                  </label>
                  <select
                    name="interest"
                    className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm transition focus:outline-none focus:ring-2 focus:ring-accent/50"
                  >
                    <option>Donating</option>
                    <option>Volunteering</option>
                    <option>Corporate Partnership</option>
                    <option>Fleet Donation</option>
                    <option>Media / Press</option>
                    <option>General Inquiry</option>
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Tell us how you'd like to get involved..."
                    className="w-full resize-none rounded-2xl border border-border bg-background px-4 py-3 text-sm transition focus:outline-none focus:ring-2 focus:ring-accent/50"
                  />
                </div>
                <Button type="submit" variant="accent" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-[#111111] py-24 text-white">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="mb-6 font-display text-4xl font-bold text-white md:text-5xl">
            Ready to make a difference?
          </h2>
          <p className="mb-10 text-lg text-white/70">
            Every contribution, large or small, keeps our vehicles rolling and our
            farmers moving.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Button size="lg" variant="accent" className="font-bold" asChild>
              <Link href="/donate">
                Donate Now <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-foreground"
              asChild
            >
              <Link href="/impact">See Our Impact</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
