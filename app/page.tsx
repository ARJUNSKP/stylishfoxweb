'use client';

import TopBanner from "@/components/TopBanner";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductCatalog from "@/components/ProductCatalog";
import FloatingIcons from "@/components/FloatingIcons";
import Loader from "@/components/Loader";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <Loader />
      <TopBanner />
      <Header />
      <Hero />
      <ProductCatalog />
      <Footer />
      <FloatingIcons />
    </div>
  );
}
