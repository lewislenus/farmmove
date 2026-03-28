import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { HowItWorks } from "@/components/HowItWorks";
import { Impact } from "@/components/Impact";
import { GetInvolved } from "@/components/GetInvolved";
import { Testimonials } from "@/components/Testimonials";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background w-full">
      <Navbar />
      <main>
        <Hero />
        <About />
        <HowItWorks />
        <Impact />
        <GetInvolved />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
