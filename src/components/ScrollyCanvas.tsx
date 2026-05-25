"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
import { motion, MotionValue, useMotionValueEvent } from "framer-motion";

interface ScrollyCanvasProps {
  onProgress: (progress: number) => void;
  onComplete: () => void;
  scrollYProgress: MotionValue<number>;
  containerRef: React.RefObject<HTMLDivElement>;
}

export const ScrollyCanvas: React.FC<ScrollyCanvasProps> = ({
  onProgress,
  onComplete,
  scrollYProgress,
  containerRef,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);

  // Preload all 120 images
  useEffect(() => {
    const totalFrames = 120;
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      const frameNum = String(i).padStart(3, "0");
      img.src = `/sequence/ezgif-frame-${frameNum}.png`;

      img.onload = () => {
        loadedCount++;
        const progress = Math.round((loadedCount / totalFrames) * 100);
        onProgress(progress);

        if (loadedCount === totalFrames) {
          setImages(loadedImages);
          onComplete();
        }
      };

      img.onerror = () => {
        loadedCount++;
        const progress = Math.round((loadedCount / totalFrames) * 100);
        onProgress(progress);

        if (loadedCount === totalFrames) {
          setImages(loadedImages);
          onComplete();
        }
      };

      loadedImages.push(img);
    }
  }, [onProgress, onComplete]);

  // Handle rendering a specific frame
  const renderFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas || images.length === 0) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = images[index];
    if (!img) return;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;

    const imgWidth = img.naturalWidth || img.width;
    const imgHeight = img.naturalHeight || img.height;

    if (imgWidth === 0 || imgHeight === 0) return;

    const imgRatio = imgWidth / imgHeight;
    const canvasRatio = canvasWidth / canvasHeight;

    let drawWidth = canvasWidth;
    let drawHeight = canvasHeight;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      // Canvas is wider than image (relatively)
      drawHeight = canvasWidth / imgRatio;
      offsetY = (canvasHeight - drawHeight) / 2;
    } else {
      // Canvas is taller than image (relatively)
      drawWidth = canvasHeight * imgRatio;
      offsetX = (canvasWidth - drawWidth) / 2;
    }

    ctx.fillStyle = "#080808";
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    
    // Draw an overlay grid effect matching data-professional narrative
    ctx.strokeStyle = "rgba(200, 169, 110, 0.03)";
    ctx.lineWidth = 1;
    const gridSpacing = 40;
    for (let x = 0; x < canvasWidth; x += gridSpacing) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvasHeight);
      ctx.stroke();
    }
    for (let y = 0; y < canvasHeight; y += gridSpacing) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvasWidth, y);
      ctx.stroke();
    }
  }, [images]);

  // Initialize canvas size and render first frame
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || images.length === 0) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    renderFrame(0);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      renderFrame(currentFrameRef.current);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [images, renderFrame]);

  // Map scroll progress to image sequence
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (images.length === 0) return;
    const frameIndex = Math.min(
      Math.floor(latest * images.length),
      images.length - 1
    );
    currentFrameRef.current = frameIndex;
    
    requestAnimationFrame(() => {
      renderFrame(frameIndex);
    });
  });

  return (
    <div ref={containerRef} className="relative w-full h-[500vh] bg-bg-dark">
      {/* Sticky Canvas Container */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden z-0">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block object-cover"
        />

        {/* Ambient overlay vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-bg-dark/80 pointer-events-none z-10" />

        {/* Pulsing scrubber bar at bottom */}
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-white/5 overflow-hidden z-20">
          <motion.div
            className="h-full bg-accent-amber opacity-75 shadow-[0_0_8px_rgba(200,169,110,0.5)]"
            style={{
              scaleX: scrollYProgress,
              transformOrigin: "left",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default ScrollyCanvas;
