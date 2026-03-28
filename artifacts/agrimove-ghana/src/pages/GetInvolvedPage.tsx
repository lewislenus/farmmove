import { Navbar } from "@/components/Navbar";
import { GetInvolved } from "@/components/GetInvolved";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

function PageHero() {
  return (
    <section className="relative pt-32 pb-20 bg-gradient-to-b from-accent/10 to-background overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl"></div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-primary font-semibold tracking-wider uppercase text-sm mb-4">Join the Movement</span>
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">Get Involved</h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Whether you donate, volunteer, or partner with us — every contribution helps us keep our trucks moving and our farmers thriving.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

const CONTACT_INFO = [
  { icon: Mail, label: "Email Us", value: "hello@agrimoveghana.org", href: "mailto:hello@agrimoveghana.org" },
  { icon: Phone, label: "Call Us", value: "+233 20 000 0000", href: "tel:+233200000000" },
  { icon: MapPin, label: "Our Office", value: "12 Independence Ave, Accra, Ghana", href: "#" },
];

function ContactSection() {
  return (
    <section className="py-20 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Contact Info */}
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Reach Out to Us</h2>
            <p className="text-muted-foreground text-lg mb-10">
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
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                    <item.icon className="h-6 w-6 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">{item.label}</p>
                    <p className="text-foreground font-medium group-hover:text-primary transition-colors">{item.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-3xl p-8"
          >
            <h3 className="text-2xl font-bold mb-6">Send Us a Message</h3>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">First Name</label>
                  <input
                    type="text"
                    placeholder="Kwame"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Last Name</label>
                  <input
                    type="text"
                    placeholder="Mensah"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email Address</label>
                <input
                  type="email"
                  placeholder="kwame@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">I'm interested in...</label>
                <select className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition">
                  <option>Donating</option>
                  <option>Volunteering</option>
                  <option>Corporate Partnership</option>
                  <option>Media / Press</option>
                  <option>General Inquiry</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  rows={4}
                  placeholder="Tell us how you'd like to get involved..."
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 px-6 bg-primary text-white rounded-xl font-semibold hover:bg-primary/90 transition-colors"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function GetInvolvedPage() {
  return (
    <div className="min-h-screen bg-background w-full">
      <Navbar />
      <main>
        <PageHero />
        <GetInvolved />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
