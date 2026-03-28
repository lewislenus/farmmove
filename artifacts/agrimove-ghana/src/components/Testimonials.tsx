import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Kwame Osei",
    role: "Tomato Farmer, Eastern Region",
    quote: "Before AgriMove, I would watch half my tomatoes rot by the road. Now, the truck comes right to my farm. I have doubled my income this season.",
    image: "https://images.unsplash.com/photo-1531125211993-9c8644ed1144?auto=format&fit=crop&q=80&w=400&h=400"
  },
  {
    name: "Aba Mensah",
    role: "Yam Cultivator, Ashanti Region",
    quote: "The free transport is a miracle. The money I save on logistics now goes to paying my children's school fees. The drivers are always on time.",
    image: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&q=80&w=400&h=400"
  }
];

export function Testimonials() {
  return (
    <section className="py-32 bg-[#111111] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center text-white/50 text-sm font-medium tracking-wide uppercase mb-6">
              <span className="text-accent mr-2 text-xl leading-none">•</span>
              Voices from the Farm
            </div>
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight">
              Hear from our farmers.
            </h3>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((testimonial, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-[2rem] p-10 flex flex-col justify-between"
            >
              <Quote className="h-8 w-8 text-accent mb-8 opacity-50" />
              <p className="text-2xl text-white/90 leading-relaxed font-light mb-12">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-white font-bold">{testimonial.name}</h4>
                  <p className="text-white/50 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
