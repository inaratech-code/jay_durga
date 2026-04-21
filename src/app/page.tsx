"use client";

import Hero from "@/components/home/Hero";
import FeaturedBrands from "@/components/home/FeaturedBrands";
import TrendingProducts from "@/components/home/TrendingProducts";
import Testimonials from "@/components/home/Testimonials";
import TrustSections from "@/components/home/TrustSections";

export default function Home() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      <Hero />
      <FeaturedBrands />
      <TrendingProducts />
      <TrustSections />
      <Testimonials />
    </div>
  );
}
