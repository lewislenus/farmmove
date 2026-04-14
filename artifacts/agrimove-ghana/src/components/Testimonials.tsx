import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { Quote } from "lucide-react";
import { fadeUp, sectionStagger, viewport } from "@/lib/motion";

const ROTATE_MS = 6500;

const testimonials = [
  {
    name: "Kwame Osei",
    role: "Tomato farmer, Eastern Region",
    quote:
      "I walk over 4 kilometers to my farm every day. If someone could give us a reliable ride, I would reach the farm rested and ready to work instead of already tired.",
    image:
      "https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&q=80&w=500&h=500",
  },
  {
    name: "Aba Mensah",
    role: "Yam cultivator, Ashanti Region",
    quote:
      "I spend money on trotro every day just to get to the farm and back. That money could go to my children's school fees or into the next planting season.",
    image:
      "https://images.unsplash.com/photo-1522556189639-b150d10dd42b?auto=format&fit=crop&q=80&w=500&h=500",
  },
  {
    name: "Yaw Boateng",
    role: "Maize grower, Bono Region",
    quote:
      "During rainy season, the paths flood and I lose whole days because I cannot reach the farm. A scheduled pickup would change everything for farmers like me.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=500&h=500",
  },
  {
    name: "Akua Frimpong",
    role: "Vegetable farmer, Central Region",
    quote:
      "Our cooperative loses produce because we cannot move it fast enough. Reliable farm transport would mean less spoilage and fairer prices at market.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=500&h=500",
  },
];

function TestimonialCard({ testimonial }: { testimonial: (typeof testimonials)[number] }) {
  return (
    <div className="flex h-full flex-col rounded-[2rem] border border-white/12 bg-white/6 p-7 backdrop-blur-md">
      <Quote className="h-8 w-8 text-accent" />
      <p className="mt-8 text-xl leading-9 text-white/88 sm:text-2xl">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="mt-10 flex items-center gap-4">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="h-14 w-14 rounded-full object-cover"
        />
        <div>
          <div className="font-semibold text-white">{testimonial.name}</div>
          <div className="text-sm text-white/56">{testimonial.role}</div>
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  const shouldReduceMotion = useReducedMotion();
  const [start, setStart] = useState(0);
  const [pause, setPause] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion || testimonials.length < 2 || pause) return undefined;

    const id = window.setInterval(() => {
      setStart((s) => (s + 1) % testimonials.length);
    }, ROTATE_MS);

    return () => window.clearInterval(id);
  }, [shouldReduceMotion, pause]);

  const cardMotion = shouldReduceMotion
    ? { initial: false, animate: { opacity: 1, y: 0 } }
    : {
        initial: { opacity: 0, y: 14 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -14 },
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
      };

  const hoverLift = shouldReduceMotion ? undefined : { y: -8 };

  return (
    <section className="w-full border-t border-[hsl(90_18%_22%/0.9)] bg-[linear-gradient(135deg,#1b2510_0%,#25311a_42%,#314022_100%)] py-12 text-white shadow-[var(--shadow-lg)] lg:py-16">
      <motion.div
        variants={sectionStagger}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="mx-auto w-full max-w-[1600px] px-6 py-2 sm:px-8 lg:px-10"
      >
        <motion.div variants={fadeUp} className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-3 text-sm font-medium uppercase tracking-[0.18em] text-white/56">
              <span className="h-2.5 w-2.5 rounded-full bg-accent" />
              Voices from the field
            </div>
            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.04em] text-[rgba(211,251,65,1)] sm:text-5xl lg:text-[3.25rem]">
              What farmers say after the ride becomes reliable.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-8 text-white/68 sm:text-lg">
            The strongest proof is still personal. These stories show what
            changes when transport finally starts working for farmers instead of
            against them.
          </p>
        </motion.div>

        <motion.div
          variants={sectionStagger}
          className="grid gap-4 md:grid-cols-2"
          onPointerEnter={() => setPause(true)}
          onPointerLeave={() => setPause(false)}
        >
          {[0, 1].map((col) => {
            const t = testimonials[(start + col) % testimonials.length];
            return (
              <div key={col} className="relative min-h-[280px] sm:min-h-[320px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={t.name}
                    className="h-full"
                    whileHover={hoverLift}
                    transition={{ duration: 0.45 }}
                    {...cardMotion}
                  >
                    <TestimonialCard testimonial={t} />
                  </motion.div>
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>

        {!shouldReduceMotion && (
          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show testimonial pair starting at ${i + 1}`}
                aria-current={start === i}
                onClick={() => setStart(i)}
                className={
                  start === i
                    ? "h-2 w-8 rounded-full bg-accent transition-[width,background-color] duration-300"
                    : "h-2 w-2 rounded-full bg-white/28 transition-[width,background-color] duration-300 hover:bg-white/45"
                }
              />
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
}
