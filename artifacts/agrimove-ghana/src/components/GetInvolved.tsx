import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function GetInvolved() {
  return (
    <section id="get-involved" className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center text-muted-foreground text-sm font-medium tracking-wide uppercase mb-6">
            <span className="text-primary mr-2 text-xl leading-none">•</span>
            Join The Movement
          </div>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-6">
            How You Can Help
          </h3>
          <p className="text-lg text-muted-foreground">
            AgriMove Ghana relies on the generosity of partners, donors, and volunteers to keep our trucks moving. Join us in transforming rural agriculture.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Donate */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-secondary rounded-[2rem] p-10 flex flex-col"
          >
            <h4 className="text-2xl font-bold mb-4">Donate</h4>
            <p className="text-muted-foreground text-sm leading-relaxed mb-8 flex-1">
              Your financial contribution directly fuels our trucks. Just $50 covers the fuel for one truck to transport goods for up to 10 farmers.
            </p>
            <Button variant="accent" className="w-full">Make a Donation</Button>
          </motion.div>

          {/* Partner */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-card border border-border/60 rounded-[2rem] p-10 flex flex-col hover:border-border transition-colors"
          >
            <h4 className="text-2xl font-bold mb-4">Partner With Us</h4>
            <p className="text-muted-foreground text-sm leading-relaxed mb-8 flex-1">
              Are you a corporate entity, NGO, or logistics company? Partner with us to scale our impact through fleet donations or operational support.
            </p>
            <Button variant="outline" className="w-full">Become a Partner</Button>
          </motion.div>

          {/* Volunteer */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-card border border-border/60 rounded-[2rem] p-10 flex flex-col hover:border-border transition-colors"
          >
            <h4 className="text-2xl font-bold mb-4">Volunteer</h4>
            <p className="text-muted-foreground text-sm leading-relaxed mb-8 flex-1">
              Join our community team. We need logistics coordinators, community liaisons, and drivers to help manage our growing network.
            </p>
            <Button variant="outline" className="w-full">Join the Team</Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
