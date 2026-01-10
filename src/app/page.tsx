import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { Services } from "@/components/landing/Services";
import { Process } from "@/components/landing/Process";
import { Testimonials } from "@/components/landing/Testimonials";
import { AboutUsGenerator } from "@/components/landing/AboutUsGenerator";
import { BlaqueMasque } from "@/components/landing/BlaqueMasque";
import { ParalegalAndMarketing } from "@/components/landing/ParalegalAndMarketing";
import { Pricing } from "@/components/landing/Pricing";
import { Contact } from "@/components/landing/Contact";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <Process />
        <BlaqueMasque />
        <ParalegalAndMarketing />
        <Testimonials />
        <Pricing />
        <AboutUsGenerator />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
