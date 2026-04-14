import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ExternalLink, Play } from "lucide-react";
import { Link } from "wouter";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import {
  getMediaContent,
  MEDIA_CONTENT_STORAGE_KEY,
  MEDIA_CONTENT_UPDATED_EVENT,
  type MediaVideo,
} from "@/lib/mediaContent";

export default function VideosPage() {
  const [videos, setVideos] = useState<MediaVideo[]>(
    () => getMediaContent().videos,
  );
  const [activeVideo, setActiveVideo] = useState<number | null>(null);

  useEffect(() => {
    const sync = () => setVideos(getMediaContent().videos);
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
    setActiveVideo((prev) =>
      prev != null && !videos[prev] ? null : prev,
    );
  }, [videos]);

  const story = activeVideo != null ? videos[activeVideo] : undefined;

  return (
    <div className="min-h-screen w-full bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative flex h-[70vh] min-h-[500px] items-end overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=2000"
          alt="Videos"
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
              Video Stories
            </span>
            <h1 className="mb-4 max-w-3xl font-display text-5xl font-bold leading-tight text-white md:text-7xl">
              Videos.
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-white/75">
              Short films from the field — farmer stories, impact reports, and
              behind-the-scenes footage from AgriMove Ghana.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Videos Grid */}
      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center text-sm font-medium uppercase tracking-wide text-muted-foreground">
                <span className="mr-2 text-xl leading-none text-primary">•</span>
                Video Stories
              </div>
              <h2 className="font-display text-4xl font-bold md:text-5xl">
                Short films from the field.
              </h2>
            </div>
            <p className="max-w-md text-lg text-muted-foreground">
              Quick stories from farmers, drivers, and the communities shaping
              AgriMove&apos;s work.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {videos.length === 0 ? (
              <p className="col-span-full rounded-[2rem] border border-dashed border-border/60 bg-card/50 py-16 text-center text-muted-foreground">
                No videos yet. Add them from the admin panel.
              </p>
            ) : (
              videos.map((video, index) => (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => setActiveVideo(index)}
                  className="group overflow-hidden rounded-[2rem] border border-border/40 bg-card text-left transition-colors hover:border-border"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/25" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-foreground transition-transform group-hover:scale-105">
                        <Play className="ml-1 h-6 w-6 fill-current" />
                      </div>
                    </div>
                    <div className="absolute bottom-5 left-5 rounded-full bg-black/55 px-3 py-1 text-xs font-semibold text-white">
                      {video.duration}
                    </div>
                  </div>
                  <div className="p-7">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {video.date}
                    </p>
                    <h3 className="mb-3 text-xl font-bold transition-colors group-hover:text-primary">
                      {video.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {video.desc}
                    </p>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Video Modal */}
      <AnimatePresence>
        {story && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-10"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-4xl overflow-hidden rounded-[2rem] bg-background"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img
                  src={story.thumbnail}
                  alt={story.title}
                  className="h-72 w-full object-cover"
                />
                <div className="absolute inset-0 bg-black/35" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-18 w-18 items-center justify-center rounded-full bg-white/90 p-5 text-foreground">
                    <Play className="ml-1 h-7 w-7 fill-current" />
                  </div>
                </div>
              </div>
              <div className="p-8 md:p-10">
                <div className="mb-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <span>{story.date}</span>
                  <span>{story.duration}</span>
                </div>
                <h3 className="mb-4 font-display text-3xl font-bold md:text-4xl">
                  {story.title}
                </h3>
                <p className="mb-6 leading-8 text-muted-foreground">
                  {story.desc}
                </p>
                {story.watchUrl ? (
                  <a
                    href={story.watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                  >
                    Watch video <ExternalLink className="h-4 w-4" />
                  </a>
                ) : null}
              </div>
              <div className="border-t border-border/40 px-8 py-4 text-right md:px-10">
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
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
