import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import {
  getMediaContent,
  MEDIA_CONTENT_STORAGE_KEY,
  MEDIA_CONTENT_UPDATED_EVENT,
  type MediaPhoto,
} from "@/lib/mediaContent";

export default function PhotosPage() {
  const [photos, setPhotos] = useState<MediaPhoto[]>(
    () => getMediaContent().photos,
  );
  const [activePhoto, setActivePhoto] = useState<number | null>(null);

  useEffect(() => {
    const sync = () => setPhotos(getMediaContent().photos);
    window.addEventListener(MEDIA_CONTENT_UPDATED_EVENT, sync);
    const onStorage = (e: StorageEvent) => {
      if (e.key === MEDIA_CONTENT_STORAGE_KEY) sync();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(MEDIA_CONTENT_UPDATED_EVENT, sync);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  useEffect(() => {
    setActivePhoto((prev) =>
      prev != null && !photos[prev] ? null : prev,
    );
  }, [photos]);

  return (
    <div className="min-h-screen w-full bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative flex h-[70vh] min-h-[500px] items-end overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=80&w=2000"
          alt="Photo gallery"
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
              Photo Journal
            </span>
            <h1 className="mb-4 max-w-3xl font-display text-5xl font-bold leading-tight text-white md:text-7xl">
              Photos.
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-white/75">
              A visual archive of routes, community pickups, and daily moments
              across Ghana.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Photo Grid */}
      <section className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <div className="mb-6 inline-flex items-center text-sm font-medium uppercase tracking-wide text-muted-foreground">
              <span className="mr-2 text-xl leading-none text-primary">•</span>
              Photo Journal
            </div>
            <h2 className="mb-4 font-display text-4xl font-bold md:text-5xl">
              Moments from the road.
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              A visual archive of routes, community pickups, and daily moments
              across Ghana.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {photos.length === 0 ? (
              <p className="col-span-full rounded-[2rem] border border-dashed border-border/60 bg-card/50 py-16 text-center text-muted-foreground">
                No photos yet. Add them from the admin panel.
              </p>
            ) : (
              photos.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setActivePhoto(index)}
                  className="group text-left"
                >
                  <div className="overflow-hidden rounded-[2rem]">
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="pt-4">
                    <p className="font-semibold text-foreground">
                      {photo.caption}
                    </p>
                    <p className="text-sm text-muted-foreground">{photo.date}</p>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {activePhoto !== null && photos[activePhoto] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-10"
            onClick={() => setActivePhoto(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={photos[activePhoto].src}
                alt={photos[activePhoto].caption}
                className="max-h-[75vh] w-full rounded-3xl object-cover"
              />
              <div className="mt-4 flex items-start justify-between">
                <div>
                  <p className="font-semibold text-white">
                    {photos[activePhoto].caption}
                  </p>
                  <p className="text-sm text-white/50">
                    {photos[activePhoto].date}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePhoto(null)}
                  className="text-sm font-medium text-white/60 transition-colors hover:text-white"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA */}
      <section className="bg-[#111111] py-24 text-white">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="mb-6 font-display text-4xl font-bold text-white md:text-5xl">
            Help us tell this story.
          </h2>
          <p className="mb-10 text-lg text-white/70">
            Share our mission, support our work, or get involved in the movement.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Button size="lg" variant="accent" className="font-bold" asChild>
              <Link href="/get-involved">
                Get Involved <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-foreground"
              asChild
            >
              <Link href="/media">All Media</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
