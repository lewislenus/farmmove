import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  ExternalLink,
  Play,
} from "lucide-react";
import { Link } from "wouter";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { createMailtoUrl } from "@/lib/mailto";
import { contactDetails } from "@/lib/site";
import {
  getMediaContent,
  MEDIA_CONTENT_STORAGE_KEY,
  MEDIA_CONTENT_UPDATED_EVENT,
} from "@/lib/mediaContent";

const filterTabs = ["All", "Articles", "Videos", "Photos"] as const;

const pressLogos: string[] = [];

type StoryState =
  | { type: "article"; index: number }
  | { type: "video"; index: number }
  | null;

export default function MediaPage() {
  const [content, setContent] = useState(() => getMediaContent());
  const [activeFilter, setActiveFilter] =
    useState<(typeof filterTabs)[number]>("All");
  const [activePhoto, setActivePhoto] = useState<number | null>(null);
  const [activeStory, setActiveStory] = useState<StoryState>(null);

  useEffect(() => {
    const sync = () => setContent(getMediaContent());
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

  const { articles, videos, photos } = content;

  const showArticles = activeFilter === "All" || activeFilter === "Articles";
  const showVideos = activeFilter === "All" || activeFilter === "Videos";
  const showPhotos = activeFilter === "All" || activeFilter === "Photos";

  const handlePressSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const outlet = String(form.get("outlet") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const details = String(form.get("details") ?? "").trim();

    if (!name || !outlet || !email || !details) {
      toast({
        title: "Missing details",
        description:
          "Please complete your name, outlet, email, and request details.",
      });
      return;
    }

    const mailto = createMailtoUrl({
      to: contactDetails.email,
      subject: `Press inquiry from ${outlet}`,
      lines: [
        `Name: ${name}`,
        `Outlet: ${outlet}`,
        `Email: ${email}`,
        "",
        details,
      ],
    });

    toast({
      title: "Opening your email app",
      description: "A press inquiry draft has been prepared for you.",
    });

    window.location.href = mailto;
  };

  const storyArticle =
    activeStory?.type === "article" ? articles[activeStory.index] : undefined;
  const storyVideo =
    activeStory?.type === "video" ? videos[activeStory.index] : undefined;

  useEffect(() => {
    setActiveStory((prev) => {
      if (!prev) return null;
      if (prev.type === "article" && !articles[prev.index]) return null;
      if (prev.type === "video" && !videos[prev.index]) return null;
      return prev;
    });
    setActivePhoto((prev) =>
      prev != null && !photos[prev] ? null : prev,
    );
  }, [articles, videos, photos]);

  return (
    <div className="min-h-screen w-full bg-background">
      <Navbar />

      <section className="relative flex h-[70vh] min-h-[500px] items-end overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=2000"
          alt="Media and press"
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
              Press & Media
            </span>
            <h1 className="mb-4 max-w-3xl font-display text-5xl font-bold leading-tight text-white md:text-7xl">
              In the Media.
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-white/75">
              Stories, articles, videos, and photos documenting AgriMove
              Ghana&apos;s farmer transport work across the country.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="sticky top-[65px] z-40 border-b border-border/40 bg-background/95 py-10 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveFilter(tab)}
                className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  activeFilter === tab
                    ? "bg-accent text-accent-foreground"
                    : "border border-border bg-secondary text-foreground hover:bg-secondary/80"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      {showArticles && (
        <section className="bg-background py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 inline-flex items-center text-sm font-medium uppercase tracking-wide text-muted-foreground">
              <span className="mr-2 text-xl leading-none text-primary">•</span>
              Latest Coverage
            </div>

            {articles.length === 0 ? (
              <p className="rounded-[2rem] border border-dashed border-border/60 bg-card/50 py-16 text-center text-muted-foreground">
                No articles yet. Add stories from the admin panel.
              </p>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setActiveStory({ type: "article", index: 0 })}
                  className="group mb-10 block w-full text-left"
                >
                  <div className="grid gap-0 overflow-hidden rounded-[2rem] border border-border/40 transition-colors hover:border-border lg:grid-cols-2">
                    <div className="relative h-72 overflow-hidden lg:h-auto">
                      <img
                        src={articles[0].image}
                        alt={articles[0].title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute left-5 top-5">
                        <span className="inline-block rounded-full bg-accent px-3 py-1.5 text-xs font-bold text-accent-foreground">
                          Featured
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col justify-center bg-card p-10">
                      <div className="mb-5 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <span className="font-semibold text-primary">
                          {articles[0].source}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" />
                          {articles[0].date}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5" />
                          {articles[0].readTime}
                        </span>
                      </div>
                      <h2 className="mb-5 font-display text-3xl font-bold leading-tight transition-colors group-hover:text-primary md:text-4xl">
                        {articles[0].title}
                      </h2>
                      <p className="mb-8 leading-relaxed text-muted-foreground">
                        {articles[0].excerpt}
                      </p>
                      <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                        Read summary <ArrowUpRight className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                </button>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {articles.slice(1).map((article, index) => (
                    <button
                      key={article.id}
                      type="button"
                      onClick={() =>
                        setActiveStory({ type: "article", index: index + 1 })
                      }
                      className="group block overflow-hidden rounded-[2rem] border border-border/40 bg-card text-left transition-colors hover:border-border"
                    >
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={article.image}
                          alt={article.title}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-7">
                        <div className="mb-4 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                          <span className="text-xs font-bold text-primary">
                            {article.source}
                          </span>
                          <span>{article.date}</span>
                          <span>{article.readTime}</span>
                        </div>
                        <h3 className="mb-3 text-lg font-bold leading-snug transition-colors group-hover:text-primary">
                          {article.title}
                        </h3>
                        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                          {article.excerpt}
                        </p>
                        <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-primary">
                          Open summary <ExternalLink className="h-3.5 w-3.5" />
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      )}

      {showVideos && (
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
                  onClick={() => setActiveStory({ type: "video", index })}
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
      )}

      {showPhotos && (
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
      )}

      <AnimatePresence>
        {activeStory && (storyArticle || storyVideo) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-10"
            onClick={() => setActiveStory(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-4xl overflow-hidden rounded-[2rem] bg-background"
              onClick={(event) => event.stopPropagation()}
            >
              {storyArticle ? (
                <>
                  <img
                    src={storyArticle.image}
                    alt={storyArticle.title}
                    className="h-72 w-full object-cover"
                  />
                  <div className="p-8 md:p-10">
                    <div className="mb-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <span className="font-semibold text-primary">
                        {storyArticle.source}
                      </span>
                      <span>{storyArticle.date}</span>
                      <span>{storyArticle.readTime}</span>
                    </div>
                    <h3 className="mb-4 font-display text-3xl font-bold md:text-4xl">
                      {storyArticle.title}
                    </h3>
                    <p className="mb-4 text-lg leading-relaxed text-muted-foreground">
                      {storyArticle.excerpt}
                    </p>
                    <p className="leading-8 text-muted-foreground">
                      {storyArticle.body}
                    </p>
                  </div>
                </>
              ) : storyVideo ? (
                <>
                  <div className="relative">
                    <img
                      src={storyVideo.thumbnail}
                      alt={storyVideo.title}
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
                      <span>{storyVideo.date}</span>
                      <span>{storyVideo.duration}</span>
                    </div>
                    <h3 className="mb-4 font-display text-3xl font-bold md:text-4xl">
                      {storyVideo.title}
                    </h3>
                    <p className="mb-6 leading-8 text-muted-foreground">
                      {storyVideo.desc}
                    </p>
                    {storyVideo.watchUrl ? (
                      <a
                        href={storyVideo.watchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                      >
                        Watch video <ExternalLink className="h-4 w-4" />
                      </a>
                    ) : null}
                  </div>
                </>
              ) : null}
              <div className="border-t border-border/40 px-8 py-4 text-right md:px-10">
                <button
                  type="button"
                  onClick={() => setActiveStory(null)}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
              onClick={(event) => event.stopPropagation()}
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

      <section id="press" className="bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <div className="mb-6 inline-flex items-center text-sm font-medium uppercase tracking-wide text-muted-foreground">
                <span className="mr-2 text-xl leading-none text-primary">•</span>
                Media Coverage
              </div>
              <h2 className="mb-6 font-display text-4xl font-bold md:text-5xl">
                Press & Media.
              </h2>
              {pressLogos.length > 0 && (
                <div className="mb-10 flex flex-wrap gap-4">
                  {pressLogos.map((logo) => (
                    <div
                      key={logo}
                      className="flex h-12 items-center justify-center rounded-2xl border border-border/60 bg-card px-6"
                    >
                      <span className="text-sm font-bold text-muted-foreground">
                        {logo}
                      </span>
                    </div>
                  ))}
                </div>
              )}
              <p className="leading-relaxed text-muted-foreground">
                AgriMove Ghana is a new initiative. We welcome press inquiries,
                interview requests, and partnership conversations as we build
                our first routes.
              </p>
            </div>

            <div className="rounded-[2rem] border border-border/40 bg-card p-10">
              <h3 className="mb-2 font-display text-2xl font-bold">
                Press Inquiries
              </h3>
              <p className="mb-8 text-sm text-muted-foreground">
                For journalists and media professionals. We respond within 24
                hours.
              </p>
              <form className="space-y-4" onSubmit={handlePressSubmit}>
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Your Name
                  </label>
                  <input
                    name="name"
                    type="text"
                    placeholder="Jane Smith"
                    className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm transition focus:outline-none focus:ring-2 focus:ring-accent/50"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Publication / Outlet
                  </label>
                  <input
                    name="outlet"
                    type="text"
                    placeholder="e.g. Ghana Business News"
                    className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm transition focus:outline-none focus:ring-2 focus:ring-accent/50"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Email
                  </label>
                  <input
                    name="email"
                    type="email"
                    placeholder="jane@outlet.com"
                    className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm transition focus:outline-none focus:ring-2 focus:ring-accent/50"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Request Details
                  </label>
                  <textarea
                    name="details"
                    rows={3}
                    placeholder="Interview request, press kit, story angle..."
                    className="w-full resize-none rounded-2xl border border-border bg-background px-4 py-3 text-sm transition focus:outline-none focus:ring-2 focus:ring-accent/50"
                  />
                </div>
                <Button type="submit" variant="accent" className="w-full">
                  Submit Inquiry <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#111111] py-24 text-white">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="mb-6 font-display text-4xl font-bold text-white md:text-5xl">
            Help us tell this story.
          </h2>
          <p className="mb-10 text-lg text-white/70">
            Share our mission, support our work, or get involved in the
            movement.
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
              <Link href="/impact">See Our Impact</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
