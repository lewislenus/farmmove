import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, ArrowUpRight, Play, Calendar, Clock, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { cn } from "@/lib/utils";

const FILTER_TABS = ["All", "Articles", "Videos", "Photos"];

const ARTICLES = [
  {
    title: "How Free Transport is Transforming Farming in Northern Ghana",
    source: "Ghana Business News",
    date: "March 14, 2026",
    readTime: "5 min read",
    excerpt: "AgriMove Ghana's free transport model is proving that removing one logistical barrier can unlock enormous economic potential for smallholder farmers across the country.",
    image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&q=80&w=800",
    href: "#",
    featured: true,
  },
  {
    title: "Non-Profit of the Year: AgriMove Ghana Wins National Agriculture Award",
    source: "Joy Online",
    date: "February 28, 2026",
    readTime: "3 min read",
    excerpt: "The Ghana Agriculture Development Authority recognised AgriMove Ghana at its annual ceremony, citing measurable impact across 12 regions.",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=80&w=800",
    href: "#",
    featured: false,
  },
  {
    title: "The Last Mile Problem: Why Getting Produce to Market Matters More Than Growing It",
    source: "Modern Ghana",
    date: "January 10, 2026",
    readTime: "7 min read",
    excerpt: "A deep dive into post-harvest losses in West Africa and how last-mile logistics solutions like AgriMove are changing the equation for farmers.",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=800",
    href: "#",
    featured: false,
  },
  {
    title: "Partnership Announcement: AgriMove and Kofi Foundation Team Up",
    source: "Press Release",
    date: "December 5, 2025",
    readTime: "2 min read",
    excerpt: "AgriMove Ghana announces a strategic partnership with the Kofi Foundation to expand its fleet and reach 1,000 farmers by end of 2026.",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800",
    href: "#",
    featured: false,
  },
];

const VIDEOS = [
  {
    title: "A Day in the Life: AgriMove Driver Kofi Asante",
    duration: "4:32",
    date: "March 2026",
    thumbnail: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=800",
    desc: "Follow Kofi from 4am pickup to market delivery — a window into the daily work that keeps 500+ farmers connected to market.",
  },
  {
    title: "Impact Report 2025: What the Numbers Mean",
    duration: "6:15",
    date: "January 2026",
    thumbnail: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&q=80&w=800",
    desc: "Executive Director Abena Owusu walks through the 2025 annual impact figures and what lies ahead for 2026.",
  },
  {
    title: "Aba's Story: From Rotting Yams to Market Success",
    duration: "3:47",
    date: "November 2025",
    thumbnail: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=80&w=800",
    desc: "Farmer Aba Mensah from the Ashanti Region shares how free transport changed her family's fortunes in a single growing season.",
  },
];

const PHOTOS = [
  {
    src: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&q=80&w=800",
    caption: "Farmers loading produce at dawn, Eastern Region",
    date: "March 2026",
  },
  {
    src: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=80&w=800",
    caption: "Fresh harvest ready for transport, Ashanti Region",
    date: "February 2026",
  },
  {
    src: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=800",
    caption: "Golden sunrise over the Volta farmlands",
    date: "January 2026",
  },
  {
    src: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=800",
    caption: "AgriMove truck en route to Accra market",
    date: "December 2025",
  },
  {
    src: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800",
    caption: "Community briefing, Northern Region",
    date: "November 2025",
  },
  {
    src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800",
    caption: "Volunteer coordination day, Accra HQ",
    date: "October 2025",
  },
];

const PRESS_LOGOS = [
  { name: "Ghana Business News", abbr: "GBN" },
  { name: "Joy Online", abbr: "Joy" },
  { name: "Modern Ghana", abbr: "MG" },
  { name: "Graphic Online", abbr: "GO" },
  { name: "3News", abbr: "3N" },
];

export default function MediaPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [activePhoto, setActivePhoto] = useState<number | null>(null);

  const showArticles = activeFilter === "All" || activeFilter === "Articles";
  const showVideos = activeFilter === "All" || activeFilter === "Videos";
  const showPhotos = activeFilter === "All" || activeFilter === "Photos";

  return (
    <div className="min-h-screen bg-background w-full">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] flex items-end overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=2000"
          alt="Media and press"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-white/90 text-sm font-medium mb-6 border border-white/20">
              Press &amp; Media
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white leading-tight mb-4 max-w-3xl">
              In the Media.
            </h1>
            <p className="text-white/75 text-lg max-w-xl leading-relaxed">
              Stories, articles, videos, and photos documenting AgriMove Ghana's work across the country.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-10 bg-background border-b border-border/40 sticky top-[65px] z-40 backdrop-blur-sm bg-background/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={cn(
                  "px-6 py-2.5 text-sm font-semibold rounded-full transition-all duration-300",
                  activeFilter === tab
                    ? "bg-accent text-accent-foreground"
                    : "bg-secondary border border-border text-foreground hover:bg-secondary/80"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {showArticles && (
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center text-muted-foreground text-sm font-medium tracking-wide uppercase mb-10">
              <span className="text-primary mr-2 text-xl leading-none">•</span>
              Latest Coverage
            </div>

            {/* Featured article */}
            <motion.a
              href={ARTICLES[0].href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group block mb-10"
            >
              <div className="grid lg:grid-cols-2 gap-0 rounded-[2rem] overflow-hidden border border-border/40 hover:border-border transition-colors">
                <div className="relative h-72 lg:h-auto overflow-hidden">
                  <img
                    src={ARTICLES[0].image}
                    alt={ARTICLES[0].title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-5 left-5">
                    <span className="inline-block bg-accent text-accent-foreground text-xs font-bold px-3 py-1.5 rounded-full">
                      Featured
                    </span>
                  </div>
                </div>
                <div className="bg-card p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-4 text-muted-foreground text-sm mb-5">
                    <span className="font-semibold text-primary">{ARTICLES[0].source}</span>
                    <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" />{ARTICLES[0].date}</span>
                    <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{ARTICLES[0].readTime}</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-display font-bold mb-5 group-hover:text-primary transition-colors leading-tight">
                    {ARTICLES[0].title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-8">{ARTICLES[0].excerpt}</p>
                  <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                    Read article <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </motion.a>

            {/* Article grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {ARTICLES.slice(1).map((article, idx) => (
                <motion.a
                  key={idx}
                  href={article.href}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group block bg-card border border-border/40 rounded-[2rem] overflow-hidden hover:border-border transition-colors"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-7">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
                      <span className="font-bold text-primary text-xs">{article.source}</span>
                      <span>{article.date}</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="text-lg font-bold mb-3 leading-snug group-hover:text-primary transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">{article.excerpt}</p>
                    <div className="flex items-center gap-1.5 text-primary font-semibold text-xs mt-5">
                      Read more <ExternalLink className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Videos */}
      {showVideos && (
        <section className={cn("py-24", showArticles ? "bg-secondary" : "bg-background")}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div>
                <div className="inline-flex items-center text-muted-foreground text-sm font-medium tracking-wide uppercase mb-6">
                  <span className="text-primary mr-2 text-xl leading-none">•</span>
                  Video Stories
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-bold">Watch our work in action.</h2>
              </div>
              <p className="text-muted-foreground text-lg max-w-sm">
                Short documentaries and farmer testimonials from the field.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {VIDEOS.map((video, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group cursor-pointer"
                >
                  <div className="relative h-52 rounded-3xl overflow-hidden mb-5">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                    {/* Play button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:scale-110">
                        <Play className="h-5 w-5 text-foreground fill-foreground ml-0.5" />
                      </div>
                    </div>
                    {/* Duration badge */}
                    <div className="absolute bottom-4 right-4 bg-black/70 text-white text-xs font-bold px-2.5 py-1 rounded-lg">
                      {video.duration}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                    <Calendar className="h-3.5 w-3.5" />
                    {video.date}
                  </div>
                  <h3 className="font-bold text-lg leading-snug mb-2 group-hover:text-primary transition-colors">{video.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{video.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Photo Gallery */}
      {showPhotos && (
        <section className={cn("py-24", !showVideos && !showArticles ? "bg-background" : "bg-background")}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div>
                <div className="inline-flex items-center text-muted-foreground text-sm font-medium tracking-wide uppercase mb-6">
                  <span className="text-primary mr-2 text-xl leading-none">•</span>
                  Photo Gallery
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-bold">From the field.</h2>
              </div>
              <p className="text-muted-foreground text-lg max-w-sm">
                Photographs documenting life, work, and progress across AgriMove's network.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {PHOTOS.map((photo, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.97 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.07 }}
                  className={cn(
                    "relative group cursor-pointer overflow-hidden rounded-2xl",
                    idx === 0 ? "col-span-2 row-span-1 h-72 md:h-80" : "h-52 md:h-60"
                  )}
                  onClick={() => setActivePhoto(idx)}
                >
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                    <div>
                      <p className="text-white text-sm font-medium leading-snug">{photo.caption}</p>
                      <p className="text-white/60 text-xs mt-1">{photo.date}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lightbox */}
      {activePhoto !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 md:p-10"
          onClick={() => setActivePhoto(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={PHOTOS[activePhoto].src}
              alt={PHOTOS[activePhoto].caption}
              className="w-full rounded-3xl object-cover max-h-[75vh]"
            />
            <div className="mt-4 flex items-start justify-between">
              <div>
                <p className="text-white font-semibold">{PHOTOS[activePhoto].caption}</p>
                <p className="text-white/50 text-sm">{PHOTOS[activePhoto].date}</p>
              </div>
              <button
                onClick={() => setActivePhoto(null)}
                className="text-white/60 hover:text-white text-sm font-medium transition-colors"
              >
                Close ✕
              </button>
            </div>
            {/* Prev / Next */}
            <div className="absolute -left-14 top-1/2 -translate-y-1/2 hidden md:block">
              <button
                onClick={() => setActivePhoto((activePhoto - 1 + PHOTOS.length) % PHOTOS.length)}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                ‹
              </button>
            </div>
            <div className="absolute -right-14 top-1/2 -translate-y-1/2 hidden md:block">
              <button
                onClick={() => setActivePhoto((activePhoto + 1) % PHOTOS.length)}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                ›
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Press Inquiries */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center text-muted-foreground text-sm font-medium tracking-wide uppercase mb-6">
                <span className="text-primary mr-2 text-xl leading-none">•</span>
                Media Coverage
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">As seen in.</h2>
              <div className="flex flex-wrap gap-4 mb-10">
                {PRESS_LOGOS.map((logo, idx) => (
                  <div
                    key={idx}
                    className="h-12 px-6 rounded-2xl bg-card border border-border/60 flex items-center justify-center"
                  >
                    <span className="font-bold text-muted-foreground text-sm">{logo.name}</span>
                  </div>
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed">
                For press inquiries, interview requests, or media kit access, please reach out to our communications team.
              </p>
            </div>

            <div className="bg-card border border-border/40 rounded-[2rem] p-10">
              <h3 className="text-2xl font-display font-bold mb-2">Press Inquiries</h3>
              <p className="text-muted-foreground text-sm mb-8">For journalists and media professionals. We respond within 24 hours.</p>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-semibold mb-2">Your Name</label>
                  <input
                    type="text"
                    placeholder="Jane Smith"
                    className="w-full px-4 py-3 rounded-2xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent/50 transition text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Publication / Outlet</label>
                  <input
                    type="text"
                    placeholder="e.g. Ghana Business News"
                    className="w-full px-4 py-3 rounded-2xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent/50 transition text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="jane@outlet.com"
                    className="w-full px-4 py-3 rounded-2xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent/50 transition text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Request Details</label>
                  <textarea
                    rows={3}
                    placeholder="Interview request, press kit, story angle..."
                    className="w-full px-4 py-3 rounded-2xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent/50 transition resize-none text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 px-6 bg-accent text-accent-foreground rounded-full font-bold hover:bg-accent/90 transition-colors text-sm"
                >
                  Submit Inquiry →
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#111111] text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">Help us tell this story.</h2>
          <p className="text-white/70 text-lg mb-10">Share our mission, support our work, or get involved in the movement.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="accent" className="rounded-full font-bold" asChild>
              <Link href="/get-involved">Get Involved <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full border-white text-white hover:bg-white hover:text-foreground" asChild>
              <Link href="/impact">See Our Impact</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
