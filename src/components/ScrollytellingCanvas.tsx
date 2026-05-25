"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
import { useScroll, useMotionValueEvent, useTransform, motion } from "framer-motion";
import { NanobannaButton } from "./ui/Nanobanna";

interface OverlayProps {
  containerRef: React.RefObject<HTMLDivElement>;
}

function Overlay({ containerRef }: OverlayProps) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Calculate smooth fade/shift transitions for 5 slides based on reference site math
  const slide1Opacity = useTransform(scrollYProgress, [0, 0.1, 0.18], [1, 1, 0]);
  const slide1Y = useTransform(scrollYProgress, [0, 0.18], [0, -100]);

  const slide2Opacity = useTransform(scrollYProgress, [0.15, 0.23, 0.32, 0.4], [0, 1, 1, 0]);
  const slide2Y = useTransform(scrollYProgress, [0.15, 0.4], [100, -100]);

  const slide3Opacity = useTransform(scrollYProgress, [0.38, 0.45, 0.53, 0.6], [0, 1, 1, 0]);
  const slide3Y = useTransform(scrollYProgress, [0.38, 0.6], [100, -100]);

  const slide4Opacity = useTransform(scrollYProgress, [0.58, 0.65, 0.73, 0.8], [0, 1, 1, 0]);
  const slide4Y = useTransform(scrollYProgress, [0.58, 0.8], [100, -100]);

  const slide5Opacity = useTransform(scrollYProgress, [0.78, 0.85, 1.0], [0, 1, 1]);
  const slide5Y = useTransform(scrollYProgress, [0.78, 1.0], [100, 0]);

  const isCtaActive = useTransform(scrollYProgress, (latest) => (latest > 0.82 ? "auto" : "none"));

  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      {/* Slide 1: Hero */}
      <motion.div
        style={{ opacity: slide1Opacity, y: slide1Y }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center p-6"
      >
        <span className="font-mono text-[10px] tracking-[0.25em] text-accent-amber uppercase mb-3 select-none">
          Associate Research & Business Analyst
        </span>
        <h1 className="font-display text-5xl md:text-7xl font-light text-text-warm tracking-wide mb-4">
          Laio Benial J
        </h1>
        <p className="font-body text-sm md:text-base text-text-warm/75 max-w-xl leading-relaxed">
          I turn raw SQL and Power BI into dashboards that make the right decision obvious.
        </p>
      </motion.div>

      {/* Slide 2: Origin (Left Aligned) */}
      <motion.div
        style={{ opacity: slide2Opacity, y: slide2Y }}
        className="absolute inset-0 flex flex-col items-start justify-center text-left p-8 md:p-24"
      >
        <div className="max-w-xl">
          <span className="font-mono text-[10px] tracking-[0.25em] text-accent-teal uppercase mb-3 select-none block">
            The work
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-light text-text-warm leading-tight mb-4">
            3 projects. Real data.<br />Measurable outcomes.
          </h2>
          <p className="font-body text-xs md:text-sm text-text-warm/70 leading-relaxed">
            Crisis monitoring, KPI automation, and pipeline reporting — built at CapeStart Software.
          </p>
        </div>
      </motion.div>

      {/* Slide 3: Craft (Right Aligned) */}
      <motion.div
        style={{ opacity: slide3Opacity, y: slide3Y }}
        className="absolute inset-0 flex flex-col items-end justify-center text-right p-8 md:p-24"
      >
        <div className="max-w-xl text-left md:text-right">
          <span className="font-mono text-[10px] tracking-[0.25em] text-accent-amber uppercase mb-3 select-none block">
            The tools
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-light text-text-warm leading-tight mb-4">
            SQL. Power BI.<br />Advanced Excel.
          </h2>
          <p className="font-body text-xs md:text-sm text-text-warm/70 leading-relaxed">
            Aggregating large-scale datasets, writing optimised queries, and automating what used to take hours.
          </p>
        </div>
      </motion.div>

      {/* Slide 4: Impact */}
      <motion.div
        style={{ opacity: slide4Opacity, y: slide4Y }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center p-6"
      >
        <span className="font-mono text-[10px] tracking-[0.25em] text-accent-teal uppercase mb-3 select-none">
          The result
        </span>
        <h2 className="font-display text-4xl md:text-6xl font-light text-text-warm tracking-wide mb-4">
          Clarity out of chaos.
        </h2>
        <p className="font-body text-sm md:text-base text-text-warm/75 max-w-xl leading-relaxed">
          {"Stakeholders open the report and immediately know what to do next. That's where good BI lives."}
        </p>
      </motion.div>

      {/* Slide 5: CTA */}
      <motion.div
        style={{ opacity: slide5Opacity, y: slide5Y, pointerEvents: isCtaActive }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center p-6"
      >
        <span className="font-mono text-[10px] tracking-[0.25em] text-accent-amber uppercase mb-3 select-none">
          {"What's next"}
        </span>
        <h2 className="font-display text-4xl md:text-6xl font-light text-text-warm tracking-wide mb-6">
          Open to new opportunities.
        </h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <NanobannaButton href="mailto:laiobenial31@gmail.com" variant="filled">
            laiobenial31@gmail.com
          </NanobannaButton>
          <NanobannaButton href="https://www.linkedin.com/in/laio-benial/" variant="bordered">
            LinkedIn ↗
          </NanobannaButton>
        </div>
      </motion.div>
    </div>
  );
}

export default function ScrollytellingCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Preload all 120 WebP images from public/ezgif-split/
  useEffect(() => {
    let loadedCount = 0;
    const preloadedImages: HTMLImageElement[] = [];
    const totalFrames = 120;

    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      const frameNum = String(i).padStart(2, "0");
      img.src = `/ezgif-split/frame_${frameNum}_delay-0.067s.webp`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === totalFrames) {
          setImagesLoaded(true);
        }
      };
      img.onerror = () => {
        loadedCount++;
        if (loadedCount === totalFrames) {
          setImagesLoaded(true);
        }
      };
      preloadedImages.push(img);
    }
    setImages(preloadedImages);
  }, []);

  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas || images.length === 0 || !images[frameIndex]) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = images[frameIndex];
    const { width, height } = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    }

    const imgRatio = img.width / img.height;
    const canvasRatio = width / height;
    let drawWidth = width;
    let drawHeight = height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawHeight = width / imgRatio;
      offsetY = (height - drawHeight) / 2;
    } else {
      drawWidth = height * imgRatio;
      offsetX = (width - drawWidth) / 2;
    }

    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  }, [images]);

  useEffect(() => {
    if (imagesLoaded) {
      drawFrame(0);
    }
    const handleResize = () => {
      if (imagesLoaded) {
        drawFrame(Math.round(119 * scrollYProgress.get()));
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [imagesLoaded, scrollYProgress, drawFrame]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!imagesLoaded) return;
    const frameIndex = Math.round(119 * latest);
    requestAnimationFrame(() => drawFrame(frameIndex));
  });

  return (
    <section ref={containerRef} className="relative h-[500vh] bg-[#080808] w-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {!imagesLoaded && (
          <div className="absolute inset-0 flex items-center justify-center z-20 bg-[#080808]">
            <div className="flex flex-col items-center gap-4">
              <div className="w-12 h-12 border-4 border-zinc-800 border-t-white rounded-full animate-spin"></div>
              <p className="text-zinc-500 font-medium tracking-widest text-sm uppercase">Loading sequence</p>
            </div>
          </div>
        )}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{ width: "100%", height: "100%" }} />
        
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none z-10" />

        {/* Ambient overlay vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/80 pointer-events-none z-10" />

        <Overlay containerRef={containerRef} />
      </div>
    </section>
  );
}
