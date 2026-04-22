import { useState, useEffect } from 'react';

/**
 * Hook to detect if the current device is mobile
 * Uses both screen width and touch capability for accurate detection
 */
export function useIsMobile(breakpoint: number = 768): boolean {
    const [isMobile, setIsMobile] = useState<boolean>(() => {
        if (typeof window === 'undefined') return false;
        return window.innerWidth < breakpoint || navigator.maxTouchPoints > 0;
    });

    useEffect(() => {
        const checkMobile = () => {
            const isMobileWidth = window.innerWidth < breakpoint;
            const isTouchDevice = navigator.maxTouchPoints > 0;
            setIsMobile(isMobileWidth || isTouchDevice);
        };

        // Check on mount
        checkMobile();

        // Use matchMedia for better performance than resize listener
        const mediaQuery = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);

        const handleChange = () => checkMobile();
        mediaQuery.addEventListener('change', handleChange);

        return () => mediaQuery.removeEventListener('change', handleChange);
    }, [breakpoint]);

    return isMobile;
}

/**
 * Hook to check if user prefers reduced motion
 */
export function usePrefersReducedMotion(): boolean {
    const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
        if (typeof window === 'undefined') return false;
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    });

    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

        const handleChange = (e: MediaQueryListEvent) => {
            setPrefersReducedMotion(e.matches);
        };

        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, []);

    return prefersReducedMotion;
}
