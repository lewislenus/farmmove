import { ArrowLeft, Compass } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-secondary px-4">
      <div className="w-full max-w-2xl rounded-[2rem] border border-border/50 bg-background p-10 text-center shadow-sm">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Compass className="h-8 w-8" />
        </div>
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          404
        </p>
        <h1 className="mb-4 font-display text-4xl font-bold md:text-5xl">
          This route does not exist.
        </h1>
        <p className="mx-auto mb-8 max-w-xl text-base leading-7 text-muted-foreground">
          The page may have moved, the URL may be incorrect, or the route was
          never meant to be public.
        </p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Button variant="accent" asChild>
            <Link href="/">
              Back Home <ArrowLeft className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/media">Visit the Media Page</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
