import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  ExternalLink,
} from "lucide-react";
import { Link } from "wouter";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  getMediaContent,
  MEDIA_CONTENT_STORAGE_KEY,
  MEDIA_CONTENT_UPDATED_EVENT,
  type MediaArticle,
} from "@/lib/mediaContent";

const CAROUSEL_INTERVAL = 6000;

export default function ArticlesPage() {
  const [articles, setArticles] = useState<MediaArticle[]>(
    () => getMediaContent().articles,
  );
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const sync = () => setArticles(getMediaContent().articles);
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

  // Featured articles for the carousel (up to 4)
  const featured = articles.slice(0, 4);

  // Auto-advance carousel
  useEffect(() => {
    if (featured.length <= 1) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % featured.length);
    }, CAROUSEL_INTERVAL);
    return () => clearInterval(timer);
  }, [featured.length]);

  // Reset slide index if articles change
  useEffect(() => {
    if (activeSlide >= featured.length) setActiveSlide(0);
  }, [activeSlide, featured.length]);

  const goToSlide = useCallback((index: number) => {
    setActiveSlide(index);
  }, []);

  const currentFeatured = featured[activeSlide] as MediaArticle | undefined;

  return (
    <div className="min-h-screen w-full bg-background">
      <Navbar />

      {/* Hero Carousel */}
      <section className="relative flex h-[75vh] min-h-[540px] items-end overflow-hidden">
        {/* Background images */}
        <AnimatePresence mode="wait">
          {currentFeatured && (
            <motion.img
              key={currentFeatured.id}
              src={currentFeatured.image}
              alt={currentFeatured.title}
              className="absolute inset-0 h-full w-full object-cover"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
            />
          )}
        </AnimatePresence>

        {/* Fallback when no articles */}
        {!currentFeatured && (
          <img
            src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&q=80&w=2000"
            alt="Articles"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {currentFeatured ? (
              <motion.div
                key={currentFeatured.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center rounded-full border border-white/20 bg-white/15 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-md">
                    Featured Article
                  </span>
                  <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
                    {currentFeatured.source}
                  </span>
                  <span className="flex items-center gap-1.5 text-sm text-white/60">
                    <Calendar className="h-3.5 w-3.5" />
                    {currentFeatured.date}
                  </span>
                  <span className="flex items-center gap-1.5 text-sm text-white/60">
                    <Clock className="h-3.5 w-3.5" />
                    {currentFeatured.readTime}
                  </span>
                </div>

                <h1 className="mb-4 max-w-3xl font-display text-4xl font-bold leading-tight text-white md:text-6xl">
                  {currentFeatured.title}
                </h1>

                <p className="mb-8 max-w-2xl text-lg leading-relaxed text-white/70">
                  {currentFeatured.excerpt}
                </p>

                <Link
                  href={`/media/articles/${currentFeatured.id}`}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-foreground transition-transform hover:scale-[1.03] active:scale-[0.98]"
                >
                  Read Article <ArrowUpRight className="h-4 w-4" />
                </Link>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <span className="mb-6 inline-flex items-center rounded-full border border-white/20 bg-white/15 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-md">
                  Articles & Coverage
                </span>
                <h1 className="mb-4 max-w-3xl font-display text-5xl font-bold leading-tight text-white md:text-7xl">
                  Latest Articles.
                </h1>
                <p className="max-w-xl text-lg leading-relaxed text-white/75">
                  News stories, features, and press coverage documenting AgriMove
                  Ghana&apos;s work across the country.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Carousel indicators */}
          {featured.length > 1 && (
            <div className="mt-8 flex items-center gap-2">
              {featured.map((article, index) => (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => goToSlide(index)}
                  className="group relative h-1.5 overflow-hidden rounded-full transition-all duration-300"
                  style={{ width: activeSlide === index ? 48 : 24 }}
                  aria-label={`Go to article: ${article.title}`}
                >
                  <span className="absolute inset-0 rounded-full bg-white/25" />
                  {activeSlide === index && (
                    <motion.span
                      className="absolute inset-0 rounded-full bg-accent"
                      initial={{ scaleX: 0, originX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: CAROUSEL_INTERVAL / 1000, ease: "linear" }}
                    />
                  )}
                  {activeSlide !== index && (
                    <span className="absolute inset-0 rounded-full bg-white/25 transition-colors group-hover:bg-white/50" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* All Articles Grid */}
      <section className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 inline-flex items-center text-sm font-medium uppercase tracking-wide text-muted-foreground">
            <span className="mr-2 text-xl leading-none text-primary">•</span>
            All Articles
          </div>

          {articles.length === 0 ? (
            <p className="rounded-[2rem] border border-dashed border-border/60 bg-card/50 py-16 text-center text-muted-foreground">
              No articles yet. Add stories from the admin panel.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <Link
                  key={article.id}
                  href={`/media/articles/${article.id}`}
                  className="group block overflow-hidden rounded-[2rem] border border-border/40 bg-card transition-colors hover:border-border"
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
                      Read article <ExternalLink className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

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
