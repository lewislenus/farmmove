import { useState, useEffect, useRef } from "react";
import { Menu, X, Leaf, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Link, useLocation } from "wouter";
import { siteLinks } from "@/lib/site";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [location] = useLocation();
  const isHome = location === "/";
  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 22,
    mass: 0.25,
  });

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location]);

  const isTransparent = isHome && !isScrolled;

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        isTransparent
          ? "bg-transparent py-4"
          : "py-3"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "flex items-center justify-between rounded-full px-5 transition-all duration-300 md:px-6",
            isTransparent
              ? "border border-white/18 bg-black/22 py-3 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.55)] backdrop-blur-xl"
              : "border border-white/40 bg-[hsl(var(--background)/0.82)] py-3 shadow-[var(--shadow)] backdrop-blur-xl",
          )}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div
              className={cn(
                "relative flex h-10 w-10 items-center justify-center rounded-full transition-transform group-hover:scale-105",
                isTransparent ? "bg-white/12 text-white" : "bg-accent text-accent-foreground",
              )}
            >
              <Leaf className="h-4 w-4" />
            </div>
            <span className={cn(
              "font-display font-bold text-xl tracking-tight transition-colors",
              isTransparent ? "text-white" : "text-foreground"
            )}>
              AgriMove
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {siteLinks.nav.map((link) => {
              const isActive = location === link.href || link.children?.some((c) => location === c.href);

              if (link.children) {
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => {
                      clearTimeout(dropdownTimeout.current);
                      setOpenDropdown(link.name);
                    }}
                    onMouseLeave={() => {
                      dropdownTimeout.current = setTimeout(() => setOpenDropdown(null), 150);
                    }}
                  >
                    <button
                      type="button"
                      className={cn(
                        "group relative flex items-center gap-1 text-sm font-medium transition-colors",
                        isTransparent ? "text-white/76 hover:text-white" : "text-foreground/68 hover:text-foreground",
                        isActive && (isTransparent ? "text-white" : "text-foreground"),
                      )}
                    >
                      <span className="relative inline-flex flex-col">
                        {link.name}
                        <motion.span
                          className="mt-1 h-px w-full origin-left bg-current"
                          initial={false}
                          animate={{ scaleX: isActive ? 1 : 0 }}
                          whileHover={{ scaleX: 1 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </span>
                      <ChevronDown className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        openDropdown === link.name && "rotate-180",
                      )} />
                    </button>

                    <AnimatePresence>
                      {openDropdown === link.name && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="absolute left-1/2 top-full z-50 mt-3 -translate-x-1/2"
                        >
                          <div className="min-w-[180px] overflow-hidden rounded-2xl border border-border/40 bg-[hsl(var(--background)/0.96)] py-2 shadow-lg backdrop-blur-xl">
                            {link.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                onClick={() => setOpenDropdown(null)}
                                className={cn(
                                  "block px-5 py-2.5 text-sm font-medium transition-colors hover:bg-secondary",
                                  location === child.href
                                    ? "text-primary"
                                    : "text-foreground/70 hover:text-foreground",
                                )}
                              >
                                {child.name}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "group relative text-sm font-medium transition-colors",
                    isTransparent ? "text-white/76 hover:text-white" : "text-foreground/68 hover:text-foreground",
                    isActive && (isTransparent ? "text-white" : "text-foreground"),
                  )}
                >
                  <span className="relative inline-flex flex-col">
                    {link.name}
                    <motion.span
                      className="mt-1 h-px w-full origin-left bg-current"
                      initial={false}
                      animate={{ scaleX: isActive ? 1 : 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              variant="accent"
              size="sm"
              asChild
              className={cn("px-6", isTransparent && "shadow-[0_14px_40px_-24px_rgba(215,255,82,0.85)]")}
            >
              <Link href="/donate">Donate</Link>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="rounded-full p-2 md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen
              ? <X className={cn("h-6 w-6", isTransparent ? "text-white" : "text-foreground")} />
              : <Menu className={cn("h-6 w-6", isTransparent ? "text-white" : "text-foreground")} />
            }
          </button>
        </div>
      </div>

      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-accent/80"
        style={{ scaleX: progressScaleX }}
      />

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mx-4 mt-3 overflow-hidden rounded-[1.75rem] border border-white/40 bg-[hsl(var(--background)/0.96)] shadow-[var(--shadow)] backdrop-blur-xl md:hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-2">
              {siteLinks.nav.map((link) => {
                if (link.children) {
                  const isExpanded = mobileExpanded === link.name;
                  const isActive = location === link.href || link.children.some((c) => location === c.href);
                  return (
                    <div key={link.name}>
                      <button
                        type="button"
                        onClick={() => setMobileExpanded(isExpanded ? null : link.name)}
                        className={cn(
                          "flex w-full items-center justify-between text-lg font-medium py-3 px-4 rounded-xl transition-colors",
                          isActive
                            ? "text-primary bg-secondary"
                            : "text-foreground hover:bg-secondary/50",
                        )}
                      >
                        {link.name}
                        <ChevronDown className={cn(
                          "h-4 w-4 transition-transform duration-200",
                          isExpanded && "rotate-180",
                        )} />
                      </button>
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <div className="ml-4 flex flex-col gap-1 pt-1">
                              {link.children.map((child) => (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  onClick={() => setIsMobileMenuOpen(false)}
                                  className={cn(
                                    "text-base font-medium py-2.5 px-4 rounded-xl transition-colors",
                                    location === child.href
                                      ? "text-primary bg-secondary"
                                      : "text-foreground/70 hover:bg-secondary/50",
                                  )}
                                >
                                  {child.name}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "text-lg font-medium py-3 px-4 rounded-xl transition-colors",
                      location === link.href
                        ? "text-primary bg-secondary"
                        : "text-foreground hover:bg-secondary/50",
                    )}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <Button variant="accent" className="mt-4 w-full" asChild>
                <Link href="/donate" onClick={() => setIsMobileMenuOpen(false)}>
                  Donate Now
                </Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
