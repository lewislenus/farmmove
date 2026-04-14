import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { Link, useParams } from "wouter";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import {
  getMediaContent,
  MEDIA_CONTENT_STORAGE_KEY,
  MEDIA_CONTENT_UPDATED_EVENT,
  type MediaArticle,
} from "@/lib/mediaContent";

export default function ArticleDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [articles, setArticles] = useState<MediaArticle[]>(
    () => getMediaContent().articles,
  );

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

  const article = articles.find((a) => a.id === id);

  if (!article) {
    return (
      <div className="min-h-screen w-full bg-background">
        <Navbar />
        <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 pt-32">
          <h1 className="mb-4 font-display text-3xl font-bold">
            Article not found
          </h1>
          <p className="mb-8 text-muted-foreground">
            The article you&apos;re looking for doesn&apos;t exist or has been
            removed.
          </p>
          <Link
            href="/media/articles"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Articles
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-background">
      <Navbar />

      {/* Hero image */}
      <section className="relative h-[50vh] min-h-[380px] overflow-hidden md:h-[60vh]">
        <img
          src={article.image}
          alt={article.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />

        <div className="absolute inset-x-0 bottom-0 z-10 mx-auto max-w-4xl px-4 pb-12 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/media/articles"
              className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/12 px-4 py-1.5 text-sm font-medium text-white/80 backdrop-blur-md transition-colors hover:bg-white/20 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Articles
            </Link>

            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-accent px-3.5 py-1 text-xs font-bold text-accent-foreground">
                {article.source}
              </span>
              <span className="flex items-center gap-1.5 text-sm text-white/70">
                <Calendar className="h-3.5 w-3.5" />
                {article.date}
              </span>
              <span className="flex items-center gap-1.5 text-sm text-white/70">
                <Clock className="h-3.5 w-3.5" />
                {article.readTime}
              </span>
            </div>

            <h1 className="font-display text-3xl font-bold leading-tight text-white md:text-5xl">
              {article.title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Article body */}
      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <p className="mb-8 text-xl leading-relaxed text-foreground/80 md:text-2xl md:leading-relaxed">
            {article.excerpt}
          </p>

          <div className="h-px w-full bg-border/60" />

          <div className="mt-8 text-base leading-[1.9] text-muted-foreground md:text-lg md:leading-[2]">
            {article.body}
          </div>
        </motion.div>

        {/* Back link */}
        <div className="mt-16 border-t border-border/40 pt-8">
          <Link
            href="/media/articles"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all articles
          </Link>
        </div>
      </article>

      <Footer />
    </div>
  );
}
