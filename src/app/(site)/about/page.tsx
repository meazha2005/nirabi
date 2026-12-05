import type { Metadata } from "next";
import AboutSection from "@/components/AboutSection";
import DesignProcess from "@/components/DesignProcess";
import FinalCTA from "@/components/FinalCTA";

export const metadata: Metadata = {
  title: "About Us — NIRABI DESIGN STUDIO",
  description: "Learn about NIRABI DESIGN STUDIO, our experienced team of interior designers and carpenters in Nanganallur, Chennai.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative border-b border-white/10 bg-[#080808] pb-16 pt-36 lg:pb-24 lg:pt-44">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-gold font-semibold">
            About Us · NIRABI DESIGN STUDIO
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl text-ivory sm:text-5xl lg:text-6xl">
            Where creativity meets timeless living.
          </h1>
          <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-ivory/80">
            <p>
              At NIRABI DESIGN STUDIO, we craft interiors that bring elegance, comfort, and individuality together. Every corner, texture, and finish is carefully considered to create spaces that are both visually stunning and effortlessly functional.
            </p>
            <p className="text-ivory/90 font-medium">
              We believe great design is not just about how a space looks, but how it makes you feel.
            </p>
          </div>
        </div>
      </section>

      <AboutSection />
      <DesignProcess />
      <FinalCTA />
    </>
  );
}
