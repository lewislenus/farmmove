import { useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  FileText,
  GripVertical,
  Image as ImageIcon,
  Loader2,
  Pencil,
  Plus,
  RotateCcw,
  ShieldAlert,
  Trash2,
  Upload,
  Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  type MediaArticle,
  type MediaContentState,
  type MediaPhoto,
  type MediaVideo,
  defaultMediaArticles,
  defaultMediaPhotos,
  defaultMediaVideos,
  getMediaContent,
  newArticleId,
  newPhotoId,
  newVideoId,
  resetMediaContent,
  saveMediaContent,
} from "@/lib/mediaContent";
import { supabase } from "@/lib/supabase";

type MediaTab = "articles" | "videos" | "photos";

function isDefaultState(state: MediaContentState): boolean {
  return (
    JSON.stringify(state.articles) === JSON.stringify(defaultMediaArticles) &&
    JSON.stringify(state.videos) === JSON.stringify(defaultMediaVideos) &&
    JSON.stringify(state.photos) === JSON.stringify(defaultMediaPhotos)
  );
}

async function uploadMediaImage(file: File): Promise<string> {
  const ext = file.name.split(".").pop() ?? "jpg";
  const fileName = `media/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabase.storage
    .from("hero-images")
    .upload(fileName, file, { cacheControl: "3600", upsert: false });
  if (error) throw error;
  const { data } = supabase.storage.from("hero-images").getPublicUrl(fileName);
  return data.publicUrl;
}

function useImageUpload(onUrl: (url: string) => void): {
  uploading: boolean;
  error: string | null;
  pick: () => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
} {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const pick = () => {
    setError(null);
    inputRef.current?.click();
  };

  const onFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Choose an image file.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("Image must be under 10 MB.");
      return;
    }
    setUploading(true);
    setError(null);
    try {
      const url = await uploadMediaImage(file);
      onUrl(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  return { uploading, error, pick, inputRef, onFileChange };
}

function ArticleRow({
  article,
  index,
  total,
  expanded,
  onToggle,
  onChange,
  onMove,
  onRemove,
}: {
  article: MediaArticle;
  index: number;
  total: number;
  expanded: boolean;
  onToggle: () => void;
  onChange: (patch: Partial<MediaArticle>) => void;
  onMove: (dir: "up" | "down") => void;
  onRemove: () => void;
}) {
  const upload = useImageUpload((url) => onChange({ image: url }));
  return (
    <div className="overflow-hidden rounded-xl border border-border/40 bg-card shadow-[var(--shadow-sm)]">
      <input
        ref={upload.inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={upload.onFileChange}
      />

      {/* Collapsed card — always visible */}
      <div className="flex items-center gap-3 p-3">
        <div className="flex shrink-0 flex-col items-center text-muted-foreground/50">
          <GripVertical className="h-4 w-4" />
        </div>

        {/* Thumbnail */}
        <div className="h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-border/30 bg-secondary/40">
          {article.image ? (
            <img
              src={article.image}
              alt={article.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted-foreground">
              <ImageIcon className="h-5 w-5" />
            </div>
          )}
        </div>

        {/* Title + meta */}
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">
            {article.title || "Untitled article"}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {[article.source, article.date, article.readTime].filter(Boolean).join(" · ") || "No details yet"}
          </p>
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1">
          {index === 0 && (
            <span className="mr-1 rounded-full bg-accent/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-accent-foreground">
              Featured
            </span>
          )}
          <button
            type="button"
            onClick={onToggle}
            className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            title={expanded ? "Collapse" : "Edit"}
          >
            {expanded ? <ChevronUp className="h-4 w-4" /> : <Pencil className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => onMove("up")}
            disabled={index === 0}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary disabled:opacity-30"
            title="Move up"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onMove("down")}
            disabled={index === total - 1}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary disabled:opacity-30"
            title="Move down"
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onRemove}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
            title="Remove"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Expanded edit form */}
      {expanded && (
        <div className="border-t border-border/40 p-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block sm:col-span-2">
              <span className="mb-1 block text-xs font-medium text-muted-foreground">Title</span>
              <input
                value={article.title}
                onChange={(e) => onChange({ title: e.target.value })}
                className="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-muted-foreground">Source</span>
              <input
                value={article.source}
                onChange={(e) => onChange({ source: e.target.value })}
                className="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-muted-foreground">Date</span>
              <input
                value={article.date}
                onChange={(e) => onChange({ date: e.target.value })}
                className="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-muted-foreground">Read time</span>
              <input
                value={article.readTime}
                onChange={(e) => onChange({ readTime: e.target.value })}
                className="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm"
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1 block text-xs font-medium text-muted-foreground">Image URL</span>
              <div className="flex gap-2">
                <input
                  value={article.image}
                  onChange={(e) => onChange({ image: e.target.value })}
                  className="h-9 min-w-0 flex-1 rounded-lg border border-border bg-background px-3 text-sm"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-9 shrink-0"
                  onClick={upload.pick}
                  disabled={upload.uploading}
                >
                  {upload.uploading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Upload className="h-3.5 w-3.5" />
                  )}
                </Button>
              </div>
            </label>
            {upload.error && (
              <p className="text-xs text-destructive sm:col-span-2">{upload.error}</p>
            )}
            <label className="block sm:col-span-2">
              <span className="mb-1 block text-xs font-medium text-muted-foreground">Excerpt</span>
              <textarea
                value={article.excerpt}
                onChange={(e) => onChange({ excerpt: e.target.value })}
                rows={2}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1 block text-xs font-medium text-muted-foreground">Body (summary)</span>
              <textarea
                value={article.body}
                onChange={(e) => onChange({ body: e.target.value })}
                rows={4}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
              />
            </label>
          </div>
        </div>
      )}
    </div>
  );
}

function VideoRow({
  video,
  index,
  total,
  onChange,
  onMove,
  onRemove,
}: {
  video: MediaVideo;
  index: number;
  total: number;
  onChange: (patch: Partial<MediaVideo>) => void;
  onMove: (dir: "up" | "down") => void;
  onRemove: () => void;
}) {
  const upload = useImageUpload((url) => onChange({ thumbnail: url }));
  return (
    <div className="rounded-xl border border-border/40 bg-card p-4 shadow-[var(--shadow-sm)]">
      <input
        ref={upload.inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={upload.onFileChange}
      />
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-muted-foreground">
          <GripVertical className="h-4 w-4" />
          <span className="text-xs font-semibold uppercase tracking-wide">Video {index + 1}</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onMove("up")}
            disabled={index === 0}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary disabled:opacity-30"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onMove("down")}
            disabled={index === total - 1}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary disabled:opacity-30"
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onRemove}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className="mb-1 block text-xs font-medium text-muted-foreground">Title</span>
          <input
            value={video.title}
            onChange={(e) => onChange({ title: e.target.value })}
            className="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-muted-foreground">Duration</span>
          <input
            value={video.duration}
            onChange={(e) => onChange({ duration: e.target.value })}
            placeholder="4:32"
            className="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-muted-foreground">Date</span>
          <input
            value={video.date}
            onChange={(e) => onChange({ date: e.target.value })}
            className="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm"
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1 block text-xs font-medium text-muted-foreground">Thumbnail URL</span>
          <div className="flex gap-2">
            <input
              value={video.thumbnail}
              onChange={(e) => onChange({ thumbnail: e.target.value })}
              className="h-9 min-w-0 flex-1 rounded-lg border border-border bg-background px-3 text-sm"
            />
            <Button type="button" variant="outline" size="sm" className="h-9 shrink-0" onClick={upload.pick} disabled={upload.uploading}>
              {upload.uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
            </Button>
          </div>
        </label>
        {upload.error && <p className="text-xs text-destructive sm:col-span-2">{upload.error}</p>}
        <label className="block sm:col-span-2">
          <span className="mb-1 block text-xs font-medium text-muted-foreground">Watch URL (optional)</span>
          <input
            value={video.watchUrl ?? ""}
            onChange={(e) =>
              onChange({ watchUrl: e.target.value.trim() ? e.target.value.trim() : undefined })
            }
            placeholder="https://youtube.com/watch?v=..."
            className="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm"
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1 block text-xs font-medium text-muted-foreground">Description</span>
          <textarea
            value={video.desc}
            onChange={(e) => onChange({ desc: e.target.value })}
            rows={3}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
          />
        </label>
      </div>
    </div>
  );
}

function PhotoRow({
  photo,
  index,
  total,
  onChange,
  onMove,
  onRemove,
}: {
  photo: MediaPhoto;
  index: number;
  total: number;
  onChange: (patch: Partial<MediaPhoto>) => void;
  onMove: (dir: "up" | "down") => void;
  onRemove: () => void;
}) {
  const upload = useImageUpload((url) => onChange({ src: url }));
  return (
    <div className="rounded-xl border border-border/40 bg-card p-4 shadow-[var(--shadow-sm)]">
      <input
        ref={upload.inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={upload.onFileChange}
      />
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-muted-foreground">
          <GripVertical className="h-4 w-4" />
          <span className="text-xs font-semibold uppercase tracking-wide">Photo {index + 1}</span>
        </div>
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => onMove("up")} disabled={index === 0} className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary disabled:opacity-30">
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
          <button type="button" onClick={() => onMove("down")} disabled={index === total - 1} className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary disabled:opacity-30">
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
          <button type="button" onClick={onRemove} className="rounded-lg p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive">
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className="mb-1 block text-xs font-medium text-muted-foreground">Image URL</span>
          <div className="flex gap-2">
            <input
              value={photo.src}
              onChange={(e) => onChange({ src: e.target.value })}
              className="h-9 min-w-0 flex-1 rounded-lg border border-border bg-background px-3 text-sm"
            />
            <Button type="button" variant="outline" size="sm" className="h-9 shrink-0" onClick={upload.pick} disabled={upload.uploading}>
              {upload.uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
            </Button>
          </div>
        </label>
        {upload.error && <p className="text-xs text-destructive sm:col-span-2">{upload.error}</p>}
        <label className="block sm:col-span-2">
          <span className="mb-1 block text-xs font-medium text-muted-foreground">Caption</span>
          <input
            value={photo.caption}
            onChange={(e) => onChange({ caption: e.target.value })}
            className="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm"
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1 block text-xs font-medium text-muted-foreground">Date</span>
          <input
            value={photo.date}
            onChange={(e) => onChange({ date: e.target.value })}
            className="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm sm:max-w-xs"
          />
        </label>
      </div>
    </div>
  );
}

export function MediaContentManager() {
  const [state, setState] = useState<MediaContentState>(() => getMediaContent());
  const [tab, setTab] = useState<MediaTab>("articles");
  const [saved, setSaved] = useState(false);
  const [expandedArticle, setExpandedArticle] = useState<string | null>(null);

  const isCustom = useMemo(() => !isDefaultState(state), [state]);

  const handleSave = () => {
    saveMediaContent(state);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    resetMediaContent();
    setState(getMediaContent());
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const moveArticles = (index: number, dir: "up" | "down") => {
    const list = [...state.articles];
    const target = dir === "up" ? index - 1 : index + 1;
    if (target < 0 || target >= list.length) return;
    [list[index], list[target]] = [list[target], list[index]];
    setState({ ...state, articles: list });
  };

  const moveVideos = (index: number, dir: "up" | "down") => {
    const list = [...state.videos];
    const target = dir === "up" ? index - 1 : index + 1;
    if (target < 0 || target >= list.length) return;
    [list[index], list[target]] = [list[target], list[index]];
    setState({ ...state, videos: list });
  };

  const movePhotos = (index: number, dir: "up" | "down") => {
    const list = [...state.photos];
    const target = dir === "up" ? index - 1 : index + 1;
    if (target < 0 || target >= list.length) return;
    [list[index], list[target]] = [list[target], list[index]];
    setState({ ...state, photos: list });
  };

  const updateArticle = (index: number, patch: Partial<MediaArticle>) => {
    const articles = state.articles.map((a, i) => (i === index ? { ...a, ...patch } : a));
    setState({ ...state, articles });
  };

  const updateVideo = (index: number, patch: Partial<MediaVideo>) => {
    const videos = state.videos.map((v, i) => (i === index ? { ...v, ...patch } : v));
    setState({ ...state, videos });
  };

  const updatePhoto = (index: number, patch: Partial<MediaPhoto>) => {
    const photos = state.photos.map((p, i) => (i === index ? { ...p, ...patch } : p));
    setState({ ...state, photos });
  };

  const removeArticle = (index: number) => {
    setState({ ...state, articles: state.articles.filter((_, i) => i !== index) });
  };

  const removeVideo = (index: number) => {
    setState({ ...state, videos: state.videos.filter((_, i) => i !== index) });
  };

  const removePhoto = (index: number) => {
    setState({ ...state, photos: state.photos.filter((_, i) => i !== index) });
  };

  const addArticle = () => {
    setState({
      ...state,
      articles: [
        ...state.articles,
        {
          id: newArticleId(),
          title: "New article",
          source: "",
          date: "",
          readTime: "",
          excerpt: "",
          image: "",
          body: "",
        },
      ],
    });
  };

  const addVideo = () => {
    setState({
      ...state,
      videos: [
        ...state.videos,
        {
          id: newVideoId(),
          title: "New video",
          duration: "",
          date: "",
          thumbnail: "",
          desc: "",
        },
      ],
    });
  };

  const addPhoto = () => {
    setState({
      ...state,
      photos: [
        ...state.photos,
        {
          id: newPhotoId(),
          src: "",
          caption: "",
          date: "",
        },
      ],
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-bold">Media page content</h2>
          <p className="text-sm text-muted-foreground">
            Edit articles, videos, and photos shown on the public Media page. The first article is the featured story.
            {isCustom && (
              <span className="ml-2 inline-flex items-center rounded-full bg-accent/20 px-2 py-0.5 text-xs font-medium text-accent-foreground">
                Customized
              </span>
            )}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {isCustom && (
            <Button variant="outline" size="sm" onClick={handleReset}>
              <RotateCcw className="mr-2 h-3.5 w-3.5" />
              Reset to defaults
            </Button>
          )}
          <Button size="sm" onClick={handleSave}>
            {saved ? "Saved!" : "Save changes"}
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 rounded-xl border border-border/40 bg-secondary/40 p-1">
        {(
          [
            { id: "articles" as const, label: "Articles", icon: FileText },
            { id: "videos" as const, label: "Videos", icon: Video },
            { id: "photos" as const, label: "Photos", icon: ImageIcon },
          ] as const
        ).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              tab === id ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>

      {tab === "articles" && (
        <div className="space-y-4">
          {state.articles.map((article, index) => (
            <ArticleRow
              key={article.id}
              article={article}
              index={index}
              total={state.articles.length}
              expanded={expandedArticle === article.id}
              onToggle={() =>
                setExpandedArticle(expandedArticle === article.id ? null : article.id)
              }
              onChange={(patch) => updateArticle(index, patch)}
              onMove={(dir) => moveArticles(index, dir)}
              onRemove={() => removeArticle(index)}
            />
          ))}
          <Button variant="outline" size="sm" onClick={addArticle}>
            <Plus className="mr-2 h-3.5 w-3.5" />
            Add article
          </Button>
        </div>
      )}

      {tab === "videos" && (
        <div className="space-y-4">
          {state.videos.map((video, index) => (
            <VideoRow
              key={video.id}
              video={video}
              index={index}
              total={state.videos.length}
              onChange={(patch) => updateVideo(index, patch)}
              onMove={(dir) => moveVideos(index, dir)}
              onRemove={() => removeVideo(index)}
            />
          ))}
          <Button variant="outline" size="sm" onClick={addVideo}>
            <Plus className="mr-2 h-3.5 w-3.5" />
            Add video
          </Button>
        </div>
      )}

      {tab === "photos" && (
        <div className="space-y-4">
          {state.photos.map((photo, index) => (
            <PhotoRow
              key={photo.id}
              photo={photo}
              index={index}
              total={state.photos.length}
              onChange={(patch) => updatePhoto(index, patch)}
              onMove={(dir) => movePhotos(index, dir)}
              onRemove={() => removePhoto(index)}
            />
          ))}
          <Button variant="outline" size="sm" onClick={addPhoto}>
            <Plus className="mr-2 h-3.5 w-3.5" />
            Add photo
          </Button>
        </div>
      )}

      <div className="flex items-start gap-2 rounded-xl border border-border/40 bg-card p-4 text-sm text-muted-foreground">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-500" />
        <p>
          Changes are stored in this browser&apos;s local storage and apply immediately on the Media page after you save.
          Use the upload button to add images to Supabase storage (same bucket as hero images, under the{" "}
          <code className="rounded bg-secondary px-1 py-0.5 text-xs">media/</code> folder).
        </p>
      </div>
    </div>
  );
}
