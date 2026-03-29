import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Mail, Phone, MapPin, HeartHandshake, Building2, UserCheck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const CONTACT_INFO = [
  { icon: Mail, label: "Email Us", value: "hello@agrimoveghana.org", href: "mailto:hello@agrimoveghana.org" },
  { icon: Phone, label: "Call Us", value: "+233 20 000 0000", href: "tel:+233200000000" },
  { icon: MapPin, label: "Our Office", value: "12 Independence Ave, Accra, Ghana", href: "#" },
];

const WAYS = [
  {
    icon: HeartHandshake,
    title: "Donate",
    badge: "Most Needed",
    desc: "Your financial contribution directly fuels our trucks. Just $50 covers the fuel for one truck to transport goods for up to 10 farmers.",
    cta: "Make a Donation",
    highlighted: true,
    impact: "$50 = 1 full truckload for 10 farmers",
  },
  {
    icon: Building2,
    title: "Partner With Us",
    badge: "Corporate",
    desc: "Are you a corporate entity, NGO, or logistics company? Partner with us to scale our impact through fleet donations or operational support.",
    cta: "Become a Partner",
    highlighted: false,
    impact: "Fleet donations • Sponsorships • In-kind support",
  },
  {
    icon: UserCheck,
    title: "Volunteer",
    badge: "Skills-Based",
    desc: "Join our community team. We need logistics coordinators, community liaisons, and drivers to help manage our growing network.",
    cta: "Join the Team",
    highlighted: false,
    impact: "Drivers • Coordinators • Community liaisons",
  },
];

const DONORS = [
  { tier: "Seed Donor", amount: "Up to $499", perks: ["Acknowledgement on website", "Quarterly impact update"], color: "bg-secondary border-border/40" },
  { tier: "Growth Donor", amount: "$500 – $4,999", perks: ["Named truck dedication", "Annual impact report", "All Seed perks"], color: "bg-accent border-accent", highlight: true },
  { tier: "Harvest Partner", amount: "$5,000+", perks: ["Co-branded vehicle", "Field visit invitation", "Board briefings", "All Growth perks"], color: "bg-secondary border-border/40" },
];

export default function GetInvolvedPage() {
  return (
    <div className="min-h-screen bg-background w-full">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] flex items-end overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=2000"
          alt="Community volunteers"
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
              Join the Movement
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white leading-tight mb-4 max-w-3xl">
              Get Involved.
            </h1>
            <p className="text-white/75 text-lg max-w-xl leading-relaxed">
              Whether you donate, volunteer, or partner with us — every contribution helps us keep our trucks moving and our farmers thriving.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Three Ways */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center text-muted-foreground text-sm font-medium tracking-wide uppercase mb-6">
              <span className="text-primary mr-2 text-xl leading-none">•</span>
              How You Can Help
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Three ways to make a difference.</h2>
            <p className="text-muted-foreground text-lg">AgriMove Ghana relies on the generosity of partners, donors, and volunteers to keep our trucks moving.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {WAYS.map((way, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`rounded-[2rem] p-10 flex flex-col border ${
                  way.highlighted
                    ? "bg-accent border-accent text-accent-foreground"
                    : "bg-card border-border/40 hover:border-border"
                }`}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                    way.highlighted ? "bg-black/10" : "bg-secondary"
                  }`}>
                    <way.icon className={`h-7 w-7 ${way.highlighted ? "text-accent-foreground" : "text-primary"}`} />
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    way.highlighted ? "bg-black/10 text-accent-foreground" : "bg-secondary text-muted-foreground"
                  }`}>
                    {way.badge}
                  </span>
                </div>
                <h4 className="text-2xl font-bold mb-4">{way.title}</h4>
                <p className={`text-sm leading-relaxed mb-6 flex-1 ${
                  way.highlighted ? "text-accent-foreground/80" : "text-muted-foreground"
                }`}>
                  {way.desc}
                </p>
                <div className={`text-xs font-medium mb-8 py-3 px-4 rounded-xl ${
                  way.highlighted ? "bg-black/10" : "bg-secondary"
                }`}>
                  <span className={way.highlighted ? "text-accent-foreground/80" : "text-muted-foreground"}>
                    Impact: {way.impact}
                  </span>
                </div>
                <Button
                  variant={way.highlighted ? "default" : "outline"}
                  className={`w-full rounded-full ${way.highlighted ? "bg-foreground text-background hover:bg-foreground/90" : ""}`}
                >
                  {way.cta}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Donor Tiers */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center text-muted-foreground text-sm font-medium tracking-wide uppercase mb-6">
              <span className="text-primary mr-2 text-xl leading-none">•</span>
              Donor Levels
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Choose your contribution level.</h2>
            <p className="text-muted-foreground text-lg">Every level of giving has a direct, measurable impact on the ground.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {DONORS.map((tier, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`rounded-[2rem] p-10 border ${tier.color} ${tier.highlight ? "text-accent-foreground" : ""}`}
              >
                {tier.highlight && (
                  <div className="flex items-center gap-2 mb-4">
                    <Star className="h-4 w-4 text-accent-foreground fill-accent-foreground" />
                    <span className="text-sm font-bold text-accent-foreground">Most Popular</span>
                  </div>
                )}
                <h4 className="text-2xl font-bold mb-2">{tier.tier}</h4>
                <p className={`text-3xl font-display font-bold mb-8 ${tier.highlight ? "text-accent-foreground" : "text-primary"}`}>
                  {tier.amount}
                </p>
                <ul className="space-y-3 mb-10">
                  {tier.perks.map((perk, i) => (
                    <li key={i} className={`flex items-center gap-3 text-sm ${tier.highlight ? "text-accent-foreground/90" : "text-muted-foreground"}`}>
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${tier.highlight ? "bg-black/10 text-accent-foreground" : "bg-primary/10 text-primary"}`}>
                        ✓
                      </span>
                      {perk}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={tier.highlight ? "default" : "outline"}
                  className={`w-full rounded-full ${tier.highlight ? "bg-foreground text-background hover:bg-foreground/90" : ""}`}
                >
                  Get Started
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-start">

            {/* Contact Info */}
            <div>
              <div className="inline-flex items-center text-muted-foreground text-sm font-medium tracking-wide uppercase mb-6">
                <span className="text-primary mr-2 text-xl leading-none">•</span>
                Contact
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Reach Out to Us.</h2>
              <p className="text-muted-foreground text-lg mb-12 leading-relaxed">
                Have a question about donations, partnerships, or volunteering? We'd love to hear from you.
              </p>

              <div className="space-y-6">
                {CONTACT_INFO.map((item, idx) => (
                  <motion.a
                    key={idx}
                    href={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center gap-5 group"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center flex-shrink-0 group-hover:bg-accent transition-colors">
                      <item.icon className="h-6 w-6 text-foreground group-hover:text-accent-foreground transition-colors" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">{item.label}</p>
                      <p className="text-foreground font-semibold group-hover:text-primary transition-colors">{item.value}</p>
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* Map placeholder */}
              <div className="mt-12 h-48 rounded-3xl bg-secondary border border-border/40 overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&q=80&w=800"
                  alt="Ghana map"
                  className="w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-5 py-3 text-center">
                    <p className="font-bold text-foreground text-sm">Accra, Ghana</p>
                    <p className="text-muted-foreground text-xs">12 Independence Ave</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-border/40 rounded-[2rem] p-10"
            >
              <h3 className="text-2xl font-display font-bold mb-2">Send Us a Message</h3>
              <p className="text-muted-foreground text-sm mb-8">We respond to all messages within 48 hours.</p>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">First Name</label>
                    <input
                      type="text"
                      placeholder="Kwame"
                      className="w-full px-4 py-3 rounded-2xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent/50 transition text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Last Name</label>
                    <input
                      type="text"
                      placeholder="Mensah"
                      className="w-full px-4 py-3 rounded-2xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent/50 transition text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email Address</label>
                  <input
                    type="email"
                    placeholder="kwame@example.com"
                    className="w-full px-4 py-3 rounded-2xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent/50 transition text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Organisation (optional)</label>
                  <input
                    type="text"
                    placeholder="Your company or NGO"
                    className="w-full px-4 py-3 rounded-2xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent/50 transition text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">I'm interested in...</label>
                  <select className="w-full px-4 py-3 rounded-2xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent/50 transition text-sm">
                    <option>Donating</option>
                    <option>Volunteering</option>
                    <option>Corporate Partnership</option>
                    <option>Fleet Donation</option>
                    <option>Media / Press</option>
                    <option>General Inquiry</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Message</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us how you'd like to get involved..."
                    className="w-full px-4 py-3 rounded-2xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent/50 transition resize-none text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 px-6 bg-accent text-accent-foreground rounded-full font-bold hover:bg-accent/90 transition-colors text-sm"
                >
                  Send Message →
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#111111] text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">Ready to make a difference?</h2>
          <p className="text-white/70 text-lg mb-10">Every contribution — large or small — keeps our trucks rolling and our farmers selling.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="accent" className="rounded-full font-bold">
              Donate Now <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full border-white text-white hover:bg-white hover:text-foreground" asChild>
              <Link href="/impact">See Our Impact</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
