"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

interface OverlayProps {
    progress: MotionValue<number>;
}

export default function Overlay({ progress }: OverlayProps) {
    // text 1 fades out quickly
    const opacity1 = useTransform(progress, [0, 0.15], [1, 0]);
    const y1 = useTransform(progress, [0, 0.15], [0, -100]);

    // text 2 fades in at 20%, peaks at 30%, fades out at 40%
    const opacity2 = useTransform(progress, [0.15, 0.25, 0.35], [0, 1, 0]);
    const y2 = useTransform(progress, [0.15, 0.25, 0.35], [100, 0, -100]);

    // text 3 fades in at 45%, peaks at 55%, fades out at 65%
    const opacity3 = useTransform(progress, [0.4, 0.5, 0.6], [0, 1, 0]);
    const y3 = useTransform(progress, [0.4, 0.5, 0.6], [100, 0, -100]);

    return (
        <div className="absolute inset-0 pointer-events-none flex flex-col justify-center items-center text-white">
            {/* Section 1 */}
            <motion.div style={{ opacity: opacity1, y: y1 }} className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-5xl md:text-8xl font-bold tracking-tighter drop-shadow-2xl">
                        Ankush Patil
                    </h1>
                    <p className="text-xl md:text-3xl mt-4 text-gray-300 font-light drop-shadow-lg">
                        Creative Developer.
                    </p>
                </div>
            </motion.div>

            {/* Section 2 */}
            <motion.div style={{ opacity: opacity2, y: y2 }} className="absolute left-10 md:left-32 inset-y-0 flex items-center">
                <h2 className="text-4xl md:text-6xl font-semibold max-w-sm md:max-w-xl leading-tight text-white drop-shadow-2xl">
                    I build digital experiences.
                </h2>
            </motion.div>

            {/* Section 3 */}
            <motion.div style={{ opacity: opacity3, y: y3 }} className="absolute right-10 md:right-32 inset-y-0 flex items-center">
                <h2 className="text-4xl md:text-6xl font-semibold max-w-sm md:max-w-xl text-right leading-tight text-white drop-shadow-2xl">
                    Bridging design and engineering.
                </h2>
            </motion.div>
        </div>
    );
}
