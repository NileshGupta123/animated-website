import { useState, useEffect } from 'react';

/**
 * A custom hook to track scroll progress within a specific range.
 * Returns a value between 0 and 1 representing the scroll progress.
 */
export function useScrollProgress() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            // For this hero, we track the progress of the window scrolling
            // Calculate how far we've scrolled down the page
            const scrollTop = window.scrollY;
            const clientHeight = document.documentElement.clientHeight;

            // We only want the animation to occur over a specific 'hero' range.
            // E.g. let's assume the hero sequence takes up 300vh of scrolling to complete.
            const HERO_SCROLL_DISTANCE = clientHeight * 3;

            // Calculate progress based on the heroic scroll distance, capped at 1.
            const rawProgress = scrollTop / HERO_SCROLL_DISTANCE;
            const clampedProgress = Math.min(Math.max(rawProgress, 0), 1);

            setProgress(clampedProgress);
        };

        // Use requestAnimationFrame for smooth non-blocking updates
        let rafId: number;
        const onScroll = () => {
            cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(handleScroll);
        };

        window.addEventListener('scroll', onScroll, { passive: true });

        // Initial calculation
        handleScroll();

        return () => {
            window.removeEventListener('scroll', onScroll);
            cancelAnimationFrame(rafId);
        };
    }, []);

    return progress;
}
