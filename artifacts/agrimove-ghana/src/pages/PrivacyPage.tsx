import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { contactDetails } from "@/lib/site";

const SECTIONS = [
  {
    title: "What we collect",
    body:
      "We only collect information you choose to share with AgriMove Ghana, including contact details, donation inquiries, volunteer applications, partnership requests, and media requests submitted through this site or by email.",
  },
  {
    title: "How we use it",
    body:
      "We use submitted information to respond to inquiries, coordinate programs, manage donations and partnerships, send relevant updates, and improve how the organization communicates with supporters and farmers.",
  },
  {
    title: "How we store and protect data",
    body:
      "We limit access to submitted information to authorized staff and partners who need it to operate AgriMove programs. We use reasonable administrative and technical safeguards, but no internet transmission or storage system can be guaranteed to be fully secure.",
  },
  {
    title: "When we share information",
    body:
      "We do not sell personal information. We may share limited information with service providers, payment partners, or operational partners only when required to deliver a service, comply with legal obligations, or protect AgriMove Ghana and the communities we serve.",
  },
  {
    title: "Your choices",
    body:
      "You can request access, correction, or deletion of the personal information you have shared with us, subject to any legal or operational retention requirements.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen w-full bg-background">
      <Navbar />
      <main className="pt-32">
        <section className="border-b border-border/40 bg-secondary/60 py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <span className="mb-6 inline-flex items-center rounded-full border border-border bg-background px-4 py-1.5 text-sm font-medium text-muted-foreground">
              Privacy Policy
            </span>
            <h1 className="max-w-3xl font-display text-5xl font-bold leading-tight md:text-6xl">
              How AgriMove Ghana handles the information you share with us.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              This policy explains how we collect, use, and protect information
              shared through our website and outreach channels.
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
              {SECTIONS.map((section) => (
                <section key={section.title}>
                  <h2 className="mb-4 font-display text-3xl font-bold">
                    {section.title}
                  </h2>
                  <p className="max-w-3xl text-base leading-8 text-muted-foreground">
                    {section.body}
                  </p>
                </section>
              ))}

              <section>
                <h2 className="mb-4 font-display text-3xl font-bold">
                  Questions about privacy
                </h2>
                <p className="max-w-3xl text-base leading-8 text-muted-foreground">
                  If you have questions about this policy or the information you
                  have shared with AgriMove Ghana, contact us at{" "}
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
