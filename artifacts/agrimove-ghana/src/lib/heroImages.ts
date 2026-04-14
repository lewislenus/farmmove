export type HeroImage = {
  src: string;
  alt: string;
};

const STORAGE_KEY = "agrimove_hero_images";
const HERO_BUCKET = "hero-images";
const MAX_REMOTE_IMAGES = 12;

export const defaultHeroImages: HeroImage[] = [
  {
    src: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=2200",
    alt: "Farm workers at sunrise",
  },
  {
    src: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=2200",
    alt: "Golden farm landscape at sunrise",
  },
  {
    src: "https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?auto=format&fit=crop&q=80&w=2200",
    alt: "Fresh produce gathered after harvest",
  },
];

export function getHeroImages(): HeroImage[] {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as HeroImage[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // fall through to defaults
  }
  return defaultHeroImages;
}

export async function getHeroImagesFromSupabase(): Promise<HeroImage[]> {
  const { isSupabaseConfigured, supabase } = await import("@/lib/supabase");
  if (!isSupabaseConfigured) return [];

  try {
    const { data, error } = await supabase.storage
      .from(HERO_BUCKET)
      .list("", {
        limit: MAX_REMOTE_IMAGES,
        sortBy: { column: "created_at", order: "desc" },
      });

    if (error || !data?.length) return [];

    return data
      .filter((item) => !!item.name && !item.name.endsWith("/"))
      .map((item) => {
        const { data: urlData } = supabase.storage
          .from(HERO_BUCKET)
          .getPublicUrl(item.name);

        const alt = item.name
          .replace(/\.[^.]+$/, "")
          .replace(/[-_]/g, " ")
          .replace(/\b\w/g, (char) => char.toUpperCase());

        return { src: urlData.publicUrl, alt };
      });
  } catch {
    return [];
  }
}

export function saveHeroImages(images: HeroImage[]): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(images));
}

export function resetHeroImages(): void {
  window.localStorage.removeItem(STORAGE_KEY);
}
