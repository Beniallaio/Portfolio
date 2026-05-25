"use client";

import React from "react";
import ScrollytellingCanvas from "@/components/ScrollytellingCanvas";
import SelectedWork from "@/components/SelectedWork";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080808] text-text-warm">
      <ScrollytellingCanvas />
      <SelectedWork />
      <Experience />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
