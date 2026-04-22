import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TiltedImageCarouselProps {
    images: string[];
    className?: string;
}

const TiltedImageCarousel = ({ images, className = '' }: TiltedImageCarouselProps) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Auto-rotate images every 3 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 3000);

        return () => clearInterval(interval);
    }, [images.length]);

    // Get the 3 visible images (left, center, right)
    const getVisibleImages = () => {
        const len = images.length;
        return [
            images[(currentIndex - 1 + len) % len], // Left
            images[currentIndex],                    // Center
            images[(currentIndex + 1) % len],        // Right
        ];
    };

    const visibleImages = getVisibleImages();

    return (
        <div className={`relative ${className}`}>
            <div className="relative h-full flex items-center justify-center">
                {/* Left Image - Tilted */}
                <motion.div
                    key={`left-${currentIndex}`}
                    initial={{ opacity: 0, x: -50, rotate: -25 }}
                    animate={{ opacity: 1, x: 0, rotate: -15 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="absolute left-0 w-[35%] aspect-[3/4] z-10"
                    style={{ transformOrigin: 'bottom center' }}
                >
                    <div className="w-full h-full rounded-2xl overflow-hidden border border-white/10 shadow-xl">
                        <img
                            src={visibleImages[0]}
                            alt="Gallery"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </motion.div>

                {/* Center Image - Straight */}
                <motion.div
                    key={`center-${currentIndex}`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="relative w-[45%] aspect-[3/4] z-20"
                >
                    <div className="w-full h-full rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl">
                        <img
                            src={visibleImages[1]}
                            alt="Gallery"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </motion.div>

                {/* Right Image - Tilted */}
                <motion.div
                    key={`right-${currentIndex}`}
                    initial={{ opacity: 0, x: 50, rotate: 25 }}
                    animate={{ opacity: 1, x: 0, rotate: 15 }}
                    exit={{ opacity: 0, x: 50 }}
                    transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="absolute right-0 w-[35%] aspect-[3/4] z-10"
                    style={{ transformOrigin: 'bottom center' }}
                >
                    <div className="w-full h-full rounded-2xl overflow-hidden border border-white/10 shadow-xl">
                        <img
                            src={visibleImages[2]}
                            alt="Gallery"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default TiltedImageCarousel;
