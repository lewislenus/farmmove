export type MediaArticle = {
  id: string;
  title: string;
  source: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
  body: string;
};

export type MediaVideo = {
  id: string;
  title: string;
  duration: string;
  date: string;
  thumbnail: string;
  desc: string;
  /** Optional link to YouTube, Vimeo, or another watch page */
  watchUrl?: string;
};

export type MediaPhoto = {
  id: string;
  src: string;
  caption: string;
  date: string;
};

export type MediaContentState = {
  articles: MediaArticle[];
  videos: MediaVideo[];
  photos: MediaPhoto[];
};

export const MEDIA_CONTENT_STORAGE_KEY = "agrimove_media_content";
const STORAGE_KEY = MEDIA_CONTENT_STORAGE_KEY;

export const MEDIA_CONTENT_UPDATED_EVENT = "agrimove-media-content-updated";

export const defaultMediaArticles: MediaArticle[] = [
  {
    id: "article-0",
    title: "Introducing AgriMove Ghana: Free Transport for Rural Farmers",
    source: "AgriMove Blog",
    date: "April 2026",
    readTime: "4 min read",
    excerpt:
      "We're launching a new initiative to provide free, reliable transport for smallholder farmers in Ghana — starting with pilot routes in the Eastern Region.",
    image:
      "https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&q=80&w=800",
    body:
      "Many smallholder farmers in Ghana walk between 2 to 5 kilometers each day just to reach their farms. AgriMove Ghana was founded to change that. We're beginning with pilot routes in the Eastern Region, working directly with local farming communities to design pickup schedules that fit their daily routines. This is the first step in a longer mission to make farm transport free and dependable across the country.",
  },
  {
    id: "article-1",
    title: "Why Farmer Transport Is the Overlooked Problem in Rural Agriculture",
    source: "AgriMove Blog",
    date: "March 2026",
    readTime: "5 min read",
    excerpt:
      "Most interventions focus on seeds, soil, and markets. But for many farmers, the biggest daily challenge is simply getting to the farm.",
    image:
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=80&w=800",
    body:
      "Agricultural programmes across West Africa invest heavily in inputs, training, and market access. These are important — but they assume farmers can get to the farm consistently. For smallholders walking long distances on unpaved roads, especially during rainy season, that assumption doesn't hold. AgriMove is built on the idea that solving transport is one of the highest-leverage things we can do for rural farming communities.",
  },
  {
    id: "article-2",
    title: "How We're Designing Our First Pilot Routes",
    source: "AgriMove Blog",
    date: "February 2026",
    readTime: "3 min read",
    excerpt:
      "We spent weeks talking to farmers and community leaders to understand where the transport gaps are — here's what we learned.",
    image:
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=800",
    body:
      "Before launching any routes, we visited farming communities in the Eastern Region to listen. We mapped the roads farmers walk, the times they need to travel, and the barriers that keep them from getting to their farms on time. Those conversations are shaping our first pilot routes — designed with farmers, not just for them.",
  },
  {
    id: "article-3",
    title: "Join Us: AgriMove Ghana Is Looking for Early Supporters",
    source: "AgriMove Blog",
    date: "January 2026",
    readTime: "2 min read",
    excerpt:
      "We're building something new and we need partners, volunteers, and donors to help get our first routes on the road.",
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800",
    body:
      "AgriMove Ghana is in its earliest days. We have a clear mission, a first set of pilot communities, and the groundwork for our initial routes. What we need now is support — whether that's funding, volunteer time, vehicle partnerships, or simply spreading the word. Every contribution at this stage has an outsized impact on what we can build.",
  },
];

export const defaultMediaVideos: MediaVideo[] = [
  {
    id: "video-0",
    title: "Why We Started AgriMove Ghana",
    duration: "2:45",
    date: "April 2026",
    thumbnail:
      "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=800",
    desc:
      "A short introduction to the problem AgriMove is tackling — and why free farmer transport could change everything for rural communities in Ghana.",
  },
  {
    id: "video-1",
    title: "Voices from the Field: Farmers on the Daily Walk",
    duration: "3:20",
    date: "March 2026",
    thumbnail:
      "https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&q=80&w=800",
    desc:
      "Farmers in the Eastern Region share what their daily commute to the farm looks like and what reliable transport would mean for them.",
  },
  {
    id: "video-2",
    title: "Mapping the First Routes: Behind the Scenes",
    duration: "4:10",
    date: "February 2026",
    thumbnail:
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=80&w=800",
    desc:
      "A look at how the AgriMove team is working with communities to plan our first pilot transport routes.",
  },
];

export const defaultMediaPhotos: MediaPhoto[] = [
  {
    id: "photo-0",
    src: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&q=80&w=800",
    caption: "Scouting farm roads in the Eastern Region",
    date: "March 2026",
  },
  {
    id: "photo-1",
    src: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=80&w=800",
    caption: "Meeting with farmers to plan pilot routes",
    date: "February 2026",
  },
  {
    id: "photo-2",
    src: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=800",
    caption: "Sunrise over farmlands along a planned route",
    date: "February 2026",
  },
  {
    id: "photo-3",
    src: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=800",
    caption: "Mapping rural roads for our first community pickups",
    date: "January 2026",
  },
  {
    id: "photo-4",
    src: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800",
    caption: "Community conversation in the Northern Region",
    date: "January 2026",
  },
  {
    id: "photo-5",
    src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800",
    caption: "Early team planning session, Accra",
    date: "December 2025",
  },
];

const defaultState: MediaContentState = {
  articles: defaultMediaArticles,
  videos: defaultMediaVideos,
  photos: defaultMediaPhotos,
};

function normalizeArticle(raw: unknown, index: number): MediaArticle {
  const o = raw as Record<string, unknown>;
  return {
    id: typeof o.id === "string" ? o.id : `article-${index}`,
    title: String(o.title ?? ""),
    source: String(o.source ?? ""),
    date: String(o.date ?? ""),
    readTime: String(o.readTime ?? ""),
    excerpt: String(o.excerpt ?? ""),
    image: String(o.image ?? ""),
    body: String(o.body ?? ""),
  };
}

function normalizeVideo(raw: unknown, index: number): MediaVideo {
  const o = raw as Record<string, unknown>;
  return {
    id: typeof o.id === "string" ? o.id : `video-${index}`,
    title: String(o.title ?? ""),
    duration: String(o.duration ?? ""),
    date: String(o.date ?? ""),
    thumbnail: String(o.thumbnail ?? ""),
    desc: String(o.desc ?? ""),
    watchUrl: typeof o.watchUrl === "string" ? o.watchUrl : undefined,
  };
}

function normalizePhoto(raw: unknown, index: number): MediaPhoto {
  const o = raw as Record<string, unknown>;
  return {
    id: typeof o.id === "string" ? o.id : `photo-${index}`,
    src: String(o.src ?? ""),
    caption: String(o.caption ?? ""),
    date: String(o.date ?? ""),
  };
}

export function getMediaContent(): MediaContentState {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return structuredClone(defaultState);

    const parsed = JSON.parse(stored) as Record<string, unknown>;
    const articles = Array.isArray(parsed.articles)
      ? parsed.articles.map((a, i) => normalizeArticle(a, i))
      : defaultState.articles;
    const videos = Array.isArray(parsed.videos)
      ? parsed.videos.map((v, i) => normalizeVideo(v, i))
      : defaultState.videos;
    const photos = Array.isArray(parsed.photos)
      ? parsed.photos.map((p, i) => normalizePhoto(p, i))
      : defaultState.photos;

    return { articles, videos, photos };
  } catch {
    return structuredClone(defaultState);
  }
}

export function saveMediaContent(state: MediaContentState): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  window.dispatchEvent(new Event(MEDIA_CONTENT_UPDATED_EVENT));
}

export function resetMediaContent(): void {
  window.localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event(MEDIA_CONTENT_UPDATED_EVENT));
}

export function newArticleId(): string {
  return `article-${crypto.randomUUID().slice(0, 8)}`;
}

export function newVideoId(): string {
  return `video-${crypto.randomUUID().slice(0, 8)}`;
}

export function newPhotoId(): string {
  return `photo-${crypto.randomUUID().slice(0, 8)}`;
}
