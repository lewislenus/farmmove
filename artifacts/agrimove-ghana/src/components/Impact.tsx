import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  defaultHeroImages,
  getHeroImages,
  getHeroImagesFromSupabase,
  type HeroImage,
} from "@/lib/heroImages";
import {
  fadeRight,
  fadeUp,
  scaleIn,
  sectionStagger,
  viewport,
} from "@/lib/motion";

function firstHeroImageFromLocal(): HeroImage {
  const stored = getHeroImages();
  return (stored.length > 0 ? stored : defaultHeroImages)[0];
}

const stats = [
  { value: "2–5 km", label: "Daily walk for farmers", note: "The distance many farmers walk to reach their farms" },
  { value: "1st", label: "Pilot region underway", note: "Starting in the Eastern Region of Ghana" },
  { value: "0", label: "Cost to farmers", note: "Our transport service will always be free" },
  { value: "100%", label: "Community-designed", note: "Routes planned with farmers, not just for them", highlighted: true },
];

export function Impact() {
  const [heroSideImage, setHeroSideImage] = useState<HeroImage>(firstHeroImageFromLocal);

  useEffect(() => {
    let mounted = true;

    const sync = async () => {
      const remoteImages = await getHeroImagesFromSupabase();
      if (!mounted) return;

      if (remoteImages.length > 0) {
        setHeroSideImage(remoteImages[0]);
        return;
      }

      const storedImages = getHeroImages();
      const list = storedImages.length > 0 ? storedImages : defaultHeroImages;
      setHeroSideImage(list[0]);
    };

    void sync();
    const onHeroImagesUpdated = () => {
      void sync();
    };
    window.addEventListener("hero-images-updated", onHeroImagesUpdated);

    return () => {
      mounted = false;
      window.removeEventListener("hero-images-updated", onHeroImagesUpdated);
    };
  }, []);

  return (
    <section id="impact" className="w-full border-t border-[hsl(90_18%_22%/0.9)] bg-[linear-gradient(135deg,#1c2711_0%,#243118_45%,#394826_100%)] py-12 text-white shadow-[var(--shadow-lg)] lg:py-16">
      <motion.div
        variants={sectionStagger}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="mx-auto w-full max-w-[1600px] px-6 py-2 sm:px-8 lg:px-10"
      >
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_380px]">
          <motion.div variants={fadeUp}>
            <div className="mb-5 inline-flex items-center gap-3 text-sm font-medium uppercase tracking-[0.18em] text-white/58">
              <span className="h-2.5 w-2.5 rounded-full bg-accent" />
              Our impact
            </div>
            <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.04em] text-[rgb(211_251_65)] sm:text-5xl lg:text-[3.45rem]">
              Real transport support shows up in time saved, confidence built, and more consistent days on the farm.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/72 sm:text-lg">
              Every number points back to a practical outcome: fewer long walks
              to the farm, lower emergency travel costs, and stronger trust
              between farming communities and the people backing the mission.
            </p>

            <motion.div variants={sectionStagger} className="mt-10 grid gap-4 md:grid-cols-2">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  variants={scaleIn}
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className={
                    stat.highlighted
                      ? "rounded-[1.9rem] bg-accent p-6 text-accent-foreground shadow-[var(--shadow-glow)]"
                      : "rounded-[1.9rem] border border-white/12 bg-white/7 p-6 backdrop-blur-md"
                  }
                >
                  <div className="text-5xl font-semibold tracking-[-0.05em]">{stat.value}</div>
                  <h3 className="mt-4 text-xl font-semibold">{stat.label}</h3>
                  <p className={stat.highlighted ? "mt-3 text-sm leading-7 text-accent-foreground/72" : "mt-3 text-sm leading-7 text-white/65"}>
                    {stat.note}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            variants={fadeRight}
            whileHover={{ y: -8 }}
            className="relative min-h-[420px] overflow-hidden rounded-[2rem] border border-white/12"
          >
            <motion.img
              src={heroSideImage.src}
              alt={heroSideImage.alt}
              whileHover={{ scale: 1.06 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,11,4,0.02),rgba(7,11,4,0.62))]" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <div className="rounded-[1.6rem] border border-white/12 bg-black/24 p-5 backdrop-blur-md">
                <div className="text-sm uppercase tracking-[0.16em] text-white/58">
                  Field note
                </div>
                <p className="mt-3 text-sm leading-7 text-white/78">
                  When transport arrives on time, farmers do not just save
                  money. They protect working hours, energy, and momentum.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
