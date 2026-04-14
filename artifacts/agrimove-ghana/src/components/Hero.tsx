import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fadeRight, fadeUpFast, sectionStagger } from "@/lib/motion";
import {
  defaultHeroImages,
  getHeroImages,
  getHeroImagesFromSupabase,
} from "@/lib/heroImages";

const headlineLines = [
  "Free Reliable transport",
  "for rural farmers",
];

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [heroImages, setHeroImages] = useState(() => getHeroImages());
  const [activeImage, setActiveImage] = useState(0);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.16]);
  const overlayY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 54]);
  const accentGlowX = useTransform(scrollYProgress, [0, 1], [0, 140]);

  useEffect(() => {
    let mounted = true;

    const syncImages = async () => {
      const remoteImages = await getHeroImagesFromSupabase();
      if (!mounted) return;

      if (remoteImages.length > 0) {
        setHeroImages(remoteImages);
        return;
      }

      const storedImages = getHeroImages();
      setHeroImages(storedImages.length > 0 ? storedImages : defaultHeroImages);
    };

    void syncImages();
    const handleSyncRequest = () => {
      void syncImages();
    };
    window.addEventListener("hero-images-updated", handleSyncRequest);

    return () => {
      mounted = false;
      window.removeEventListener("hero-images-updated", handleSyncRequest);
    };
  }, []);

  useEffect(() => {
    if (heroImages.length === 0) return undefined;

    const interval = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % heroImages.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [heroImages.length]);

  useEffect(() => {
    if (activeImage >= heroImages.length) {
      setActiveImage(0);
    }
  }, [activeImage, heroImages.length]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="-mt-24 pb-0 pt-0 lg:-mt-28"
    >
      <div className="relative min-h-[calc(100vh+6rem)] w-full overflow-hidden border-y border-white/20 shadow-[var(--shadow-lg)] lg:min-h-[calc(100vh+7rem)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={heroImages[activeImage].src}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            style={
              shouldReduceMotion
                ? undefined
                : { y: imageY, scale: imageScale }
            }
          >
            <img
              src={heroImages[activeImage].src}
              alt={heroImages[activeImage].alt}
              className="h-full w-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        <motion.div
          className="absolute inset-0 bg-[linear-gradient(112deg,rgba(14,22,8,0.9)_10%,rgba(14,22,8,0.48)_42%,rgba(14,22,8,0.08)_72%)]"
          style={shouldReduceMotion ? undefined : { y: overlayY }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,233,153,0.42),transparent_34%)]" />
        <motion.div
          className="absolute -right-24 top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(217,255,63,0.26),transparent_62%)] blur-3xl"
          style={shouldReduceMotion ? undefined : { x: accentGlowX }}
        />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-[linear-gradient(180deg,transparent,rgba(10,18,6,0.74))]" />

        <motion.div
          className="relative z-10 mx-auto flex min-h-[calc(100vh+6rem)] w-full max-w-[1600px] flex-col justify-between px-6 py-6 text-white sm:px-8 sm:py-8 lg:min-h-[calc(100vh+7rem)] lg:px-10 lg:py-10"
          style={shouldReduceMotion ? undefined : { y: contentY }}
        >
          <div className="grid flex-1 items-center gap-10 pt-24 lg:grid-cols-[minmax(0,1fr)_320px] lg:pt-28">
            <motion.div
              variants={sectionStagger}
              initial="hidden"
              animate="visible"
              className="max-w-4xl"
            >
              <div className="space-y-2">
                {headlineLines.map((line, index) => (
                  <div key={line} className="overflow-hidden">
                    <motion.span
                      initial={{ y: "110%", opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        duration: 0.9,
                        delay: 0.1 + index * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="block font-display text-5xl font-semibold leading-[1.02] tracking-[-0.05em] text-white sm:text-6xl lg:text-[5.5rem]"
                    >
                      {line}
                    </motion.span>
                  </div>
                ))}
              </div>

              <motion.p
                variants={fadeUpFast}
                className="mt-6 max-w-2xl text-base leading-8 text-white/76 sm:text-lg"
              >
                On average, many smallholder farmers in Ghana walk between 2 to
                5 kilometers daily just to reach their farms. AgriMove exists
                to replace that burden with dependable transport to and from
                the farm.
              </motion.p>

              <motion.div
                variants={fadeUpFast}
                className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
              >
                <Button size="lg" variant="accent" asChild className="w-full sm:w-auto">
                  <a href="#get-involved">
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </motion.div>

            </motion.div>

            <motion.div
              variants={fadeRight}
              initial="hidden"
              animate="visible"
              whileHover={shouldReduceMotion ? undefined : { y: -6 }}
              className="justify-self-end"
            >
              <div className="w-full max-w-[320px] rounded-[2rem] border border-white/16 bg-[linear-gradient(180deg,rgba(255,255,255,0.18),rgba(255,255,255,0.08))] p-7 shadow-[0_22px_54px_-24px_rgba(0,0,0,0.48)] backdrop-blur-xl">
                <div className="mb-5 flex items-center gap-3 text-white">
                  <motion.span
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : { scale: [1, 1.25, 1], opacity: [1, 0.7, 1] }
                    }
                    transition={{
                      duration: 2.8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="block h-2.5 w-2.5 rounded-full bg-accent"
                  />
                  <h3 className="text-lg font-semibold">Our mission</h3>
                </div>
                <p className="text-sm leading-7 text-white/76">
                  Too many farmers are still losing time and energy walking 2
                  to 5 kilometers a day to reach the farm. We work to remove
                  that barrier with reliable daily transport.
                </p>
                <a
                  href="#impact"
                  className="mt-8 inline-flex items-center text-sm font-semibold text-white transition-opacity hover:opacity-80"
                >
                  Explore impact
                  <motion.span
                    whileHover={shouldReduceMotion ? undefined : { x: 4, y: -2 }}
                    className="inline-flex"
                  >
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </motion.span>
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
