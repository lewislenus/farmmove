import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Kwame Osei",
    role: "Tomato Farmer, Eastern Region",
    quote: "Before AgriMove, I would watch half my tomatoes rot by the road waiting for a tro-tro that charged too much. Now, the truck comes right to my farm. I have doubled my income this season.",
    image: "https://images.unsplash.com/photo-1531125211993-9c8644ed1144?auto=format&fit=crop&q=80&w=400&h=400" // African man portrait
  },
  {
    name: "Aba Mensah",
    role: "Yam Cultivator, Ashanti Region",
    quote: "The free transport is a miracle. The money I save on logistics now goes to paying my children's school fees. The AgriMove drivers are always on time and handle our goods with care.",
    image: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&q=80&w=400&h=400" // African woman portrait
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Quote className="h-12 w-12 text-primary mx-auto mb-6 opacity-50" />
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Voices from the Farm</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((testimonial, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm"
            >
              <p className="text-xl text-white/90 leading-relaxed font-light mb-8 italic">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-14 h-14 rounded-full object-cover border-2 border-primary"
                />
                <div>
                  <h4 className="text-white font-bold text-lg">{testimonial.name}</h4>
                  <p className="text-primary">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
