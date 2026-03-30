"use client";

import { BackToTop } from "@/components/layout/BackToTop";
import { Footer } from "@/components/layout/Footer";
import { MobileCtaBar } from "@/components/layout/MobileCtaBar";
import { Navbar } from "@/components/layout/Navbar";
import { ImageLightboxProvider } from "@/components/providers/ImageLightboxProvider";
import { About } from "@/components/sections/About";
import { Certificates } from "@/components/sections/Certificates";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Ports } from "@/components/sections/Ports";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { LoadingScreen } from "@/components/ui/LoadingScreen";

export default function HomePage() {
  return (
    <LoadingScreen>
      <ImageLightboxProvider>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[110] focus:rounded-lg focus:bg-cyan-500 focus:px-4 focus:py-2 focus:text-marine-950"
        >
          Przejdź do treści
        </a>
        <Navbar />
        <main id="main" className="pb-24 md:pb-0">
          <Hero />
          <About />
          <Services />
          <Ports />
          <Testimonials />
          <Certificates />
          <Contact />
        </main>
        <Footer />
        <MobileCtaBar />
        <BackToTop />
      </ImageLightboxProvider>
    </LoadingScreen>
  );
}
