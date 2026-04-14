import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  GripVertical,
  ImagePlus,
  KeyRound,
  LayoutDashboard,
  Link2,
  Loader2,
  LogOut,
  Mail,
  Image as ImageIcon,
  Plus,
  RefreshCw,
  ShieldAlert,
  Trash2,
  Upload,
  UserPlus,
  Users,
  Handshake,
  Clock,
  RotateCcw,
  Newspaper,
} from "lucide-react";
import type { Session } from "@supabase/supabase-js";
import { MediaContentManager } from "@/components/admin/MediaContentManager";
import { Button } from "@/components/ui/button";
import {
  type HeroImage,
  defaultHeroImages,
  getHeroImages,
  resetHeroImages,
  saveHeroImages,
} from "@/lib/heroImages";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

type InquiryRecord = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  organisation: string | null;
  interest: string | null;
  message: string;
  createdAt?: string;
};

type Section = "overview" | "inquiries" | "hero" | "media";

type AuthState =
  | { method: "supabase"; session: Session }
  | { method: "key"; key: string };

function formatDate(value?: string) {
  if (!value) return "Unknown";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Unknown";
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function getAuthHeaders(auth: AuthState): Record<string, string> {
  if (auth.method === "supabase") {
    return { Authorization: `Bearer ${auth.session.access_token}` };
  }
  return { "x-admin-key": auth.key };
}

/* ---------- Sidebar Nav ---------- */

const navItems: { id: Section; label: string; icon: React.ReactNode }[] = [
  { id: "overview", label: "Overview", icon: <LayoutDashboard className="h-4 w-4" /> },
  { id: "inquiries", label: "Inquiries", icon: <Mail className="h-4 w-4" /> },
  { id: "hero", label: "Hero Images", icon: <ImageIcon className="h-4 w-4" /> },
  { id: "media", label: "Media", icon: <Newspaper className="h-4 w-4" /> },
];

/* ---------- Auth Gate ---------- */

function AuthGate({
  onAuthenticated,
}: {
  onAuthenticated: (auth: AuthState) => void;
}) {
  const [mode, setMode] = useState<"email" | "signup" | "key">(isSupabaseConfigured ? "email" : "key");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [adminKey, setAdminKey] = useState(
    () => window.localStorage.getItem("admin_dashboard_key") ?? "",
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [checkingSession, setCheckingSession] = useState(isSupabaseConfigured);

  // Check for existing Supabase session on mount
  useEffect(() => {
    if (!isSupabaseConfigured) return;
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        onAuthenticated({ method: "supabase", session });
      }
      setCheckingSession(false);
    });
  }, [onAuthenticated]);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Enter both email and password.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: password.trim(),
      });
      if (authError) throw authError;
      if (!data.session) throw new Error("No session returned");
      onAuthenticated({ method: "supabase", session: data.session });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Login failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Enter both email and password.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const { data, error: authError } = await supabase.auth.signUp({
        email: email.trim(),
        password: password.trim(),
      });
      if (authError) throw authError;
      // If email confirmation is enabled, session will be null
      if (data.session) {
        onAuthenticated({ method: "supabase", session: data.session });
      } else {
        setSuccess(
          "Account created! Check your email for a confirmation link, then sign in.",
        );
        setPassword("");
        setConfirmPassword("");
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Signup failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleKeyLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminKey.trim()) {
      setError("Enter your admin key.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/inquiries?limit=1", {
        headers: { "x-admin-key": adminKey.trim() },
      });
      if (!res.ok) throw new Error("Invalid admin key");
      window.localStorage.setItem("admin_dashboard_key", adminKey.trim());
      onAuthenticated({ method: "key", key: adminKey.trim() });
    } catch {
      setError("Invalid admin key. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (checkingSession) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border border-border/40 bg-card p-8 shadow-[var(--shadow-md)]">
          {/* Header */}
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <ShieldAlert className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold">Admin Access</h1>
              <p className="text-xs text-muted-foreground">
                AgriMove Dashboard
              </p>
            </div>
          </div>

          {/* Method tabs */}
          {isSupabaseConfigured && (
            <div className="mb-6 flex rounded-xl bg-secondary/60 p-1">
              <button
                type="button"
                onClick={() => { setMode("email"); setError(null); }}
                className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  mode === "email"
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Mail className="h-3.5 w-3.5" />
                Email Login
              </button>
              <button
                type="button"
                onClick={() => { setMode("key"); setError(null); }}
                className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  mode === "key"
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <KeyRound className="h-3.5 w-3.5" />
                Admin Key
              </button>
            </div>
          )}

          {/* Email login form */}
          {mode === "email" && (
            <form onSubmit={handleEmailLogin} className="space-y-4">
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium text-muted-foreground"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="h-11 w-full rounded-xl border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-accent/60"
                />
              </div>
              <div>
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-sm font-medium text-muted-foreground"
                >
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="h-11 w-full rounded-xl border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-accent/60"
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-2.5 text-sm text-destructive">
                  <ShieldAlert className="h-4 w-4 shrink-0" />
                  {error}
                </div>
              )}

              <Button type="submit" disabled={loading} className="h-11 w-full">
                {loading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Mail className="mr-2 h-4 w-4" />
                )}
                {loading ? "Signing in..." : "Sign In with Email"}
              </Button>

              <p className="text-center text-sm text-muted-foreground">
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={() => { setMode("signup"); setError(null); setSuccess(null); }}
                  className="font-medium text-primary hover:underline"
                >
                  Create one
                </button>
              </p>
            </form>
          )}

          {/* Signup form */}
          {mode === "signup" && (
            <form onSubmit={handleSignup} className="space-y-4">
              <div>
                <label
                  htmlFor="signup-email"
                  className="mb-1.5 block text-sm font-medium text-muted-foreground"
                >
                  Email
                </label>
                <input
                  id="signup-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="h-11 w-full rounded-xl border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-accent/60"
                />
              </div>
              <div>
                <label
                  htmlFor="signup-password"
                  className="mb-1.5 block text-sm font-medium text-muted-foreground"
                >
                  Password
                </label>
                <input
                  id="signup-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  autoComplete="new-password"
                  className="h-11 w-full rounded-xl border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-accent/60"
                />
              </div>
              <div>
                <label
                  htmlFor="signup-confirm"
                  className="mb-1.5 block text-sm font-medium text-muted-foreground"
                >
                  Confirm Password
                </label>
                <input
                  id="signup-confirm"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter your password"
                  autoComplete="new-password"
                  className="h-11 w-full rounded-xl border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-accent/60"
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-2.5 text-sm text-destructive">
                  <ShieldAlert className="h-4 w-4 shrink-0" />
                  {error}
                </div>
              )}

              {success && (
                <div className="flex items-center gap-2 rounded-xl border border-green-300/40 bg-green-50 px-4 py-2.5 text-sm text-green-700 dark:border-green-700/40 dark:bg-green-950/30 dark:text-green-400">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  {success}
                </div>
              )}

              <Button type="submit" disabled={loading || !!success} className="h-11 w-full">
                {loading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <UserPlus className="mr-2 h-4 w-4" />
                )}
                {loading ? "Creating account..." : "Create Account"}
              </Button>

              <p className="text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => { setMode("email"); setError(null); setSuccess(null); }}
                  className="font-medium text-primary hover:underline"
                >
                  Sign in
                </button>
              </p>
            </form>
          )}

          {/* Admin key form */}
          {mode === "key" && (
            <form onSubmit={handleKeyLogin} className="space-y-4">
              <div>
                <label
                  htmlFor="admin-key"
                  className="mb-1.5 block text-sm font-medium text-muted-foreground"
                >
                  Admin Key
                </label>
                <input
                  id="admin-key"
                  type="password"
                  value={adminKey}
                  onChange={(e) => setAdminKey(e.target.value)}
                  placeholder="Enter your admin key"
                  className="h-11 w-full rounded-xl border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-accent/60"
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-2.5 text-sm text-destructive">
                  <ShieldAlert className="h-4 w-4 shrink-0" />
                  {error}
                </div>
              )}

              <Button type="submit" disabled={loading} className="h-11 w-full">
                {loading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <KeyRound className="mr-2 h-4 w-4" />
                )}
                {loading ? "Verifying..." : "Sign In with Key"}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- Stat Card ---------- */

function StatCard({
  icon,
  label,
  value,
  className,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-border/40 bg-card p-5 shadow-[var(--shadow-sm)] ${className ?? ""}`}
    >
      <div className="mb-3 flex items-center gap-2 text-muted-foreground">
        {icon}
        <span className="text-xs font-semibold uppercase tracking-wide">
          {label}
        </span>
      </div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  );
}

/* ---------- Hero Image Manager ---------- */

function HeroImageManager() {
  const [images, setImages] = useState<HeroImage[]>(() => getHeroImages());
  const [newSrc, setNewSrc] = useState("");
  const [newAlt, setNewAlt] = useState("");
  const [saved, setSaved] = useState(false);
  const [previewErrors, setPreviewErrors] = useState<Set<number>>(new Set());
  const [addMode, setAddMode] = useState<"upload" | "url">("upload");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isCustom = useMemo(() => {
    return JSON.stringify(images) !== JSON.stringify(defaultHeroImages);
  }, [images]);

  const handleSave = () => {
    saveHeroImages(images);
    window.dispatchEvent(new Event("hero-images-updated"));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    resetHeroImages();
    setImages(defaultHeroImages);
    setPreviewErrors(new Set());
    window.dispatchEvent(new Event("hero-images-updated"));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleAdd = () => {
    if (!newSrc.trim()) return;
    setImages((prev) => [
      ...prev,
      { src: newSrc.trim(), alt: newAlt.trim() || "Hero image" },
    ]);
    setNewSrc("");
    setNewAlt("");
  };

  const uploadFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      setUploadError("Please select an image file (JPG, PNG, WebP, etc.).");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setUploadError("Image must be under 10 MB.");
      return;
    }

    setUploading(true);
    setUploadError(null);

    try {
      const ext = file.name.split(".").pop() ?? "jpg";
      const fileName = `hero-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

      const { error } = await supabase.storage
        .from("hero-images")
        .upload(fileName, file, {
          cacheControl: "3600",
          upsert: false,
        });

      if (error) throw error;

      const { data: urlData } = supabase.storage
        .from("hero-images")
        .getPublicUrl(fileName);

      const altText = file.name
        .replace(/\.[^.]+$/, "")
        .replace(/[-_]/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());

      setImages((prev) => {
        const next = [...prev, { src: urlData.publicUrl, alt: altText }];
        saveHeroImages(next);
        return next;
      });
      window.dispatchEvent(new Event("hero-images-updated"));
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : "Upload failed. Please try again.",
      );
    } finally {
      setUploading(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files?.length) return;
    Array.from(files).forEach((file) => uploadFile(file));
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const files = e.dataTransfer.files;
    if (!files?.length) return;
    Array.from(files).forEach((file) => uploadFile(file));
  };

  const handleRemove = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
    setPreviewErrors((prev) => {
      const next = new Set(prev);
      next.delete(index);
      return next;
    });
  };

  const handleMove = (index: number, direction: "up" | "down") => {
    setImages((prev) => {
      const next = [...prev];
      const target = direction === "up" ? index - 1 : index + 1;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const handleImageError = (index: number) => {
    setPreviewErrors((prev) => new Set(prev).add(index));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-bold">Hero Images</h2>
          <p className="text-sm text-muted-foreground">
            Manage the carousel images displayed on the homepage hero section.
            {isCustom && (
              <span className="ml-2 inline-flex items-center rounded-full bg-accent/20 px-2 py-0.5 text-xs font-medium text-accent-foreground">
                Customized
              </span>
            )}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {isCustom && (
            <Button variant="outline" size="sm" onClick={handleReset}>
              <RotateCcw className="mr-2 h-3.5 w-3.5" />
              Reset to Defaults
            </Button>
          )}
          <Button size="sm" onClick={handleSave} disabled={images.length === 0}>
            {saved ? "Saved!" : "Save Changes"}
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        {images.map((image, index) => (
          <div
            key={`${image.src}-${index}`}
            className="group flex items-center gap-3 rounded-xl border border-border/40 bg-card p-3 shadow-[var(--shadow-sm)] transition-shadow hover:shadow-[var(--shadow)]"
          >
            <div className="flex shrink-0 flex-col items-center gap-0.5 text-muted-foreground/50">
              <GripVertical className="h-4 w-4" />
            </div>
            <div className="h-16 w-24 shrink-0 overflow-hidden rounded-lg border border-border/30 bg-secondary/40">
              {previewErrors.has(index) ? (
                <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                  <ImageIcon className="h-5 w-5" />
                </div>
              ) : (
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-full w-full object-cover"
                  onError={() => handleImageError(index)}
                />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{image.alt}</p>
              <p className="truncate text-xs text-muted-foreground">
                {image.src}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
              <button
                type="button"
                onClick={() => handleMove(index, "up")}
                disabled={index === 0}
                className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground disabled:opacity-30"
                title="Move up"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleMove(index, "down")}
                disabled={index === images.length - 1}
                className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground disabled:opacity-30"
                title="Move down"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleRemove(index)}
                className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                title="Remove"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}

        {images.length === 0 && (
          <div className="rounded-xl border border-dashed border-border/60 bg-card/50 p-8 text-center text-sm text-muted-foreground">
            No hero images configured. Add one below or reset to defaults.
          </div>
        )}
      </div>

      {/* Add new image section */}
      <div className="rounded-xl border border-border/40 bg-card p-4 shadow-[var(--shadow-sm)]">
        <div className="mb-3 flex items-center justify-between">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <ImagePlus className="h-4 w-4 text-muted-foreground" />
            Add New Image
          </p>
          <div className="flex rounded-lg bg-secondary/60 p-0.5">
            <button
              type="button"
              onClick={() => { setAddMode("upload"); setUploadError(null); }}
              className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                addMode === "upload"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Upload className="h-3 w-3" />
              Upload
            </button>
            <button
              type="button"
              onClick={() => { setAddMode("url"); setUploadError(null); }}
              className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                addMode === "url"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Link2 className="h-3 w-3" />
              URL
            </button>
          </div>
        </div>

        {/* Upload mode */}
        {addMode === "upload" && (
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileSelect}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              disabled={uploading}
              className={`flex w-full flex-col items-center gap-3 rounded-xl border-2 border-dashed p-8 transition-colors ${
                dragOver
                  ? "border-accent bg-accent/5"
                  : "border-border/60 hover:border-accent/60 hover:bg-secondary/30"
              } ${uploading ? "pointer-events-none opacity-60" : ""}`}
            >
              {uploading ? (
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/80">
                  <Upload className="h-5 w-5 text-muted-foreground" />
                </div>
              )}
              <div className="text-center">
                <p className="text-sm font-medium">
                  {uploading
                    ? "Uploading..."
                    : "Click to upload or drag and drop"}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  JPG, PNG, WebP up to 10 MB
                </p>
              </div>
            </button>
          </div>
        )}

        {/* URL mode */}
        {addMode === "url" && (
          <div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="url"
                value={newSrc}
                onChange={(e) => setNewSrc(e.target.value)}
                placeholder="Image URL (e.g. https://images.unsplash.com/...)"
                className="h-10 flex-1 rounded-lg border border-border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/60"
              />
              <input
                type="text"
                value={newAlt}
                onChange={(e) => setNewAlt(e.target.value)}
                placeholder="Alt text description"
                className="h-10 rounded-lg border border-border bg-background px-3 text-sm sm:w-56 focus:outline-none focus:ring-2 focus:ring-accent/60"
              />
              <Button
                size="sm"
                variant="outline"
                onClick={handleAdd}
                disabled={!newSrc.trim()}
                className="h-10"
              >
                <Plus className="mr-2 h-3.5 w-3.5" />
                Add
              </Button>
            </div>
            {newSrc.trim() && (
              <div className="mt-3 overflow-hidden rounded-lg border border-border/30">
                <img
                  src={newSrc}
                  alt="Preview"
                  className="h-32 w-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
            )}
          </div>
        )}

        {uploadError && (
          <div className="mt-3 flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-2.5 text-sm text-destructive">
            <ShieldAlert className="h-4 w-4 shrink-0" />
            {uploadError}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- Main Admin Page ---------- */

export default function AdminPage() {
  const [auth, setAuth] = useState<AuthState | null>(null);
  const [section, setSection] = useState<Section>("overview");
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const userEmail = auth?.method === "supabase"
    ? auth.session.user.email
    : null;

  const stats = useMemo(() => {
    const latest = inquiries[0]?.createdAt;
    const partnerCount = inquiries.filter((item) =>
      (item.interest ?? "").toLowerCase().includes("partner"),
    ).length;
    return { total: inquiries.length, latest: formatDate(latest), partnerCount };
  }, [inquiries]);

  // Listen for Supabase auth state changes (token refresh, etc.)
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (auth?.method === "supabase" && session) {
          setAuth({ method: "supabase", session });
        }
      },
    );
    return () => subscription.unsubscribe();
  }, [auth?.method]);

  const loadInquiries = useCallback(async () => {
    if (!auth) return;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/inquiries?limit=300", {
        headers: getAuthHeaders(auth),
      });
      const payload = (await response.json()) as {
        success: boolean;
        message?: string;
        inquiries?: InquiryRecord[];
      };
      if (!response.ok || !payload.success) {
        throw new Error(payload.message ?? "Failed to load inquiries");
      }
      setInquiries(payload.inquiries ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load inquiries");
    } finally {
      setLoading(false);
    }
  }, [auth]);

  useEffect(() => {
    if (auth) loadInquiries();
  }, [auth, loadInquiries]);

  const handleLogout = async () => {
    if (auth?.method === "supabase") {
      await supabase.auth.signOut();
    }
    window.localStorage.removeItem("admin_dashboard_key");
    setAuth(null);
    setInquiries([]);
  };

  if (!auth) {
    return <AuthGate onAuthenticated={setAuth} />;
  }

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Mobile sidebar toggle */}
      <button
        type="button"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed left-4 top-4 z-50 rounded-xl border border-border/40 bg-card p-2.5 shadow-[var(--shadow)] lg:hidden"
      >
        <LayoutDashboard className="h-5 w-5" />
      </button>

      {/* Sidebar overlay on mobile */}
      {sidebarOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-border/40 bg-card transition-transform duration-200 lg:relative lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center gap-3 border-b border-border/40 px-5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <LayoutDashboard className="h-4 w-4" />
          </div>
          <div>
            <p className="font-display text-sm font-bold">AgriMove</p>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
              Admin Panel
            </p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSection(item.id);
                setSidebarOpen(false);
              }}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                section === item.id
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        {/* User info + logout */}
        <div className="border-t border-border/40 px-3 py-3">
          {userEmail && (
            <div className="mb-2 flex items-center gap-2 rounded-xl px-3 py-2">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                {userEmail[0].toUpperCase()}
              </div>
              <p className="min-w-0 truncate text-xs text-muted-foreground">
                {userEmail}
              </p>
            </div>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          {/* Overview */}
          {section === "overview" && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-2xl font-bold sm:text-3xl">
                  Dashboard
                </h1>
                <p className="text-sm text-muted-foreground">
                  Welcome back{userEmail ? `, ${userEmail}` : ""}. Here's an overview of your site activity.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <StatCard
                  icon={<Users className="h-4 w-4" />}
                  label="Total Inquiries"
                  value={stats.total}
                />
                <StatCard
                  icon={<Clock className="h-4 w-4" />}
                  label="Latest Submission"
                  value={
                    <span className="text-base font-semibold">
                      {stats.latest}
                    </span>
                  }
                />
                <StatCard
                  icon={<Handshake className="h-4 w-4" />}
                  label="Partnership Leads"
                  value={stats.partnerCount}
                />
              </div>

              <div className="rounded-2xl border border-border/40 bg-card p-5 shadow-[var(--shadow-sm)]">
                <h3 className="mb-3 text-sm font-semibold">Quick Actions</h3>
                <div className="flex flex-wrap gap-3">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setSection("inquiries")}
                  >
                    <Mail className="mr-2 h-3.5 w-3.5" />
                    View Inquiries
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setSection("hero")}
                  >
                    <ImageIcon className="mr-2 h-3.5 w-3.5" />
                    Manage Hero Images
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setSection("media")}
                  >
                    <Newspaper className="mr-2 h-3.5 w-3.5" />
                    Manage Media Page
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={loadInquiries}
                    disabled={loading}
                  >
                    <RefreshCw
                      className={`mr-2 h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                    />
                    Refresh Data
                  </Button>
                </div>
              </div>

              <div className="rounded-2xl border border-border/40 bg-card shadow-[var(--shadow-sm)]">
                <div className="flex items-center justify-between border-b border-border/40 px-5 py-4">
                  <h3 className="text-sm font-semibold">Recent Inquiries</h3>
                  <button
                    type="button"
                    onClick={() => setSection("inquiries")}
                    className="text-xs font-medium text-primary hover:underline"
                  >
                    View all
                  </button>
                </div>
                <div className="divide-y divide-border/20">
                  {inquiries.slice(0, 5).map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 px-5 py-3"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                        {item.firstName[0]}
                        {item.lastName[0]}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">
                          {item.firstName} {item.lastName}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {item.message}
                        </p>
                      </div>
                      <span className="shrink-0 text-xs text-muted-foreground">
                        {formatDate(item.createdAt)}
                      </span>
                    </div>
                  ))}
                  {inquiries.length === 0 && (
                    <div className="px-5 py-8 text-center text-sm text-muted-foreground">
                      {loading ? "Loading..." : "No inquiries yet."}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Inquiries */}
          {section === "inquiries" && (
            <div className="space-y-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h1 className="font-display text-2xl font-bold">
                    Inquiries
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    Messages submitted from the Get Involved page.
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={loadInquiries}
                  disabled={loading}
                >
                  <RefreshCw
                    className={`mr-2 h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                  />
                  Refresh
                </Button>
              </div>

              {error && (
                <div className="flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                  <ShieldAlert className="h-4 w-4 shrink-0" />
                  {error}
                </div>
              )}

              <div className="overflow-hidden rounded-2xl border border-border/40 bg-card shadow-[var(--shadow-sm)]">
                <div className="overflow-x-auto">
                  <table className="min-w-full text-left text-sm">
                    <thead className="border-b border-border/40 bg-secondary/40 text-xs uppercase tracking-wide text-muted-foreground">
                      <tr>
                        <th className="px-4 py-3">Date</th>
                        <th className="px-4 py-3">Name</th>
                        <th className="px-4 py-3">Email</th>
                        <th className="px-4 py-3">Interest</th>
                        <th className="px-4 py-3">Organisation</th>
                        <th className="px-4 py-3">Message</th>
                      </tr>
                    </thead>
                    <tbody>
                      {inquiries.length === 0 ? (
                        <tr>
                          <td
                            colSpan={6}
                            className="px-4 py-12 text-center text-muted-foreground"
                          >
                            {loading
                              ? "Loading inquiries..."
                              : "No inquiries loaded yet."}
                          </td>
                        </tr>
                      ) : (
                        inquiries.map((item) => (
                          <tr
                            key={item.id}
                            className="border-b border-border/20 align-top transition-colors hover:bg-secondary/20"
                          >
                            <td className="px-4 py-4 whitespace-nowrap">
                              {formatDate(item.createdAt)}
                            </td>
                            <td className="px-4 py-4 whitespace-nowrap font-medium">
                              {item.firstName} {item.lastName}
                            </td>
                            <td className="px-4 py-4">
                              <a
                                href={`mailto:${item.email}`}
                                className="text-primary underline underline-offset-2"
                              >
                                {item.email}
                              </a>
                            </td>
                            <td className="px-4 py-4">
                              {item.interest ? (
                                <span className="inline-flex rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                                  {item.interest}
                                </span>
                              ) : (
                                "-"
                              )}
                            </td>
                            <td className="px-4 py-4">
                              {item.organisation ?? "-"}
                            </td>
                            <td className="min-w-[300px] px-4 py-4">
                              {item.message}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Hero Images */}
          {section === "hero" && <HeroImageManager />}

          {/* Media (articles, videos, photos) */}
          {section === "media" && <MediaContentManager />}
        </div>
      </main>
    </div>
  );
}
