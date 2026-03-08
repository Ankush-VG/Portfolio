"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import Overlay from "./Overlay";

const FRAME_COUNT = 120;
const getFramePath = (index: number) =>
    `/sequence/frame_${index.toString().padStart(3, "0")}_delay-0.066s.png`;

export default function ScrollyCanvas({ children }: { children?: React.ReactNode }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);

    // We track the scroll progress of the 500vh container
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Map the 0-1 scroll progress to the total frame count
    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

    // Preload all images on mount
    useEffect(() => {
        let loadedCount = 0;
        const loadedImages: HTMLImageElement[] = [];

        for (let i = 0; i < FRAME_COUNT; i++) {
            const img = new Image();
            img.src = getFramePath(i);
            img.onload = () => {
                loadedCount++;
                if (loadedCount === FRAME_COUNT) {
                    setImagesLoaded(true);
                }
            };
            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, []);

    // Central render logic for the canvas
    const renderFrame = (index: number) => {
        if (!imagesLoaded || !canvasRef.current || !images[index]) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = images[index];

        // Ensure we handle object-fit: cover equivalent logic so the video feels natural on mobile and desktop
        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;

        let renderWidth, renderHeight, x, y;

        if (canvasRatio > imgRatio) {
            renderWidth = canvas.width;
            renderHeight = canvas.width / imgRatio;
            x = 0;
            y = (canvas.height - renderHeight) / 2;
        } else {
            renderWidth = canvas.height * imgRatio;
            renderHeight = canvas.height;
            x = (canvas.width - renderWidth) / 2;
            y = 0;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Use better image smoothing
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, x, y, renderWidth, renderHeight);
    };

    // Re-render when framer motion updates the value on scroll
    useMotionValueEvent(frameIndex, "change", (latest) => {
        renderFrame(Math.round(latest));
    });

    // Initialize canvas size and bind resize event
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                // The display size is the window size
                const displayWidth = window.innerWidth;
                const displayHeight = window.innerHeight;

                canvasRef.current.width = displayWidth;
                canvasRef.current.height = displayHeight;

                // Render the current frame again after resize
                renderFrame(Math.round(frameIndex.get() || 0));
            }
        };

        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [imagesLoaded]);

    return (
        <div ref={containerRef} className="h-[500vh] relative w-full bg-[#121212]">
            {/* Sticky container that locks during the 500vh scroll */}
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="w-full h-full block"
                />

                <Overlay progress={scrollYProgress} />

                {/* Parallax Overlays or other children will go here */}
                {children}
            </div>
        </div>
    );
}
