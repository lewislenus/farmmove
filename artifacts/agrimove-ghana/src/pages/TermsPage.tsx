import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { contactDetails } from "@/lib/site";

const TERMS = [
  {
    title: "Use of this website",
    body:
      "You may use this website to learn about AgriMove Ghana, contact the team, support the mission, and share legitimate inquiries. You agree not to misuse the site, interfere with its operation, or submit fraudulent or harmful content.",
  },
  {
    title: "Content and intellectual property",
    body:
      "Unless otherwise noted, the content on this website, including copy, design, branding, photographs, and program descriptions, is owned by or licensed to AgriMove Ghana and may not be reproduced for commercial purposes without permission.",
  },
  {
    title: "Program information",
    body:
      "We work to keep all descriptions, impact figures, and operating details accurate and current, but the information on this website is provided for general informational purposes and may change as our programs evolve.",
  },
  {
    title: "External links",
    body:
      "This site may link to third-party services such as maps, email providers, or partner resources. AgriMove Ghana is not responsible for the content, policies, or practices of those third-party services.",
  },
  {
    title: "Limitation of liability",
    body:
      "To the fullest extent allowed by law, AgriMove Ghana is not liable for any indirect, incidental, or consequential damages arising from use of this website or reliance on the information it contains.",
  },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen w-full bg-background">
      <Navbar />
      <main className="pt-32">
        <section className="border-b border-border/40 bg-secondary/60 py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <span className="mb-6 inline-flex items-center rounded-full border border-border bg-background px-4 py-1.5 text-sm font-medium text-muted-foreground">
              Terms of Service
            </span>
            <h1 className="max-w-3xl font-display text-5xl font-bold leading-tight md:text-6xl">
              Terms that govern use of the AgriMove Ghana website.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              These terms apply to visitors, supporters, media contacts, and
              partners who use this site.
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto grid max-w-5xl gap-16 px-4 sm:px-6 lg:grid-cols-[220px_1fr] lg:px-8">
            <div className="text-sm text-muted-foreground">
              <p className="font-semibold text-foreground">Last updated</p>
              <p>April 5, 2026</p>
              <p className="mt-6 font-semibold text-foreground">Contact</p>
              <a
                href={`mailto:${contactDetails.email}`}
                className="transition-colors hover:text-foreground"
              >
                {contactDetails.email}
              </a>
            </div>

            <div className="space-y-12">
              {TERMS.map((term) => (
                <section key={term.title}>
                  <h2 className="mb-4 font-display text-3xl font-bold">
                    {term.title}
                  </h2>
                  <p className="max-w-3xl text-base leading-8 text-muted-foreground">
                    {term.body}
                  </p>
                </section>
              ))}

              <section>
                <h2 className="mb-4 font-display text-3xl font-bold">
                  Governing contact
                </h2>
                <p className="max-w-3xl text-base leading-8 text-muted-foreground">
                  Questions about these terms should be directed to{" "}
                  <a
                    href={`mailto:${contactDetails.email}`}
                    className="text-primary transition-colors hover:text-primary/80"
                  >
                    {contactDetails.email}
                  </a>
                  .
                </p>
              </section>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
