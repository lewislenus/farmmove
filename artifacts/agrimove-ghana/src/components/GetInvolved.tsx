import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Heart, Handshake, Users } from "lucide-react";

export function GetInvolved() {
  return (
    <section id="get-involved" className="py-24 relative">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-primary/5 dark:bg-primary/10"></div>
      <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(var(--border) 1px, transparent 1px)', backgroundSize: '32px 32px', opacity: 0.5 }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-3">Join The Movement</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold mb-6">How You Can Help</h3>
          <p className="text-lg text-muted-foreground">
            AgriMove Ghana relies on the generosity of partners, donors, and volunteers to keep our trucks moving. Join us in transforming rural agriculture.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Donate */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-3xl p-8 border-2 border-primary/20 shadow-lg relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -z-10 transition-transform group-hover:scale-110"></div>
            <Heart className="h-10 w-10 text-primary mb-6" />
            <h4 className="text-2xl font-bold mb-4">Donate</h4>
            <p className="text-muted-foreground mb-8 min-h-[80px]">
              Your financial contribution directly fuels our trucks. Just $50 covers the fuel for one truck to transport goods for up to 10 farmers.
            </p>
            <Button className="w-full" size="lg">Make a Donation</Button>
          </motion.div>

          {/* Partner */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-card rounded-3xl p-8 border border-border shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-bl-full -z-10 transition-transform group-hover:scale-110"></div>
            <Handshake className="h-10 w-10 text-accent mb-6" />
            <h4 className="text-2xl font-bold mb-4">Partner With Us</h4>
            <p className="text-muted-foreground mb-8 min-h-[80px]">
              Are you a corporate entity, NGO, or logistics company? Partner with us to scale our impact through fleet donations or operational support.
            </p>
            <Button variant="outline" className="w-full" size="lg">Become a Partner</Button>
          </motion.div>

          {/* Volunteer */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-card rounded-3xl p-8 border border-border shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary rounded-bl-full -z-10 transition-transform group-hover:scale-110"></div>
            <Users className="h-10 w-10 text-foreground mb-6" />
            <h4 className="text-2xl font-bold mb-4">Volunteer</h4>
            <p className="text-muted-foreground mb-8 min-h-[80px]">
              Join our community team. We need logistics coordinators, community liaisons, and drivers to help manage our growing network.
            </p>
            <Button variant="secondary" className="w-full" size="lg">Join the Team</Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
