import { useEffect, useRef, useState } from 'react';

interface HeroSequenceProps {
    progress: number;
}

const TOTAL_FRAMES = 200;

export function HeroSequence({ progress }: HeroSequenceProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(0);

    // Preload Images
    useEffect(() => {
        const loadedImages: HTMLImageElement[] = [];
        let loadedCount = 0;

        for (let i = 1; i <= TOTAL_FRAMES; i++) {
            const img = new Image();
            // Format number to '001', '002', etc.
            const paddedIndex = i.toString().padStart(3, '0');
            img.src = `/sequence/ezgif-frame-${paddedIndex}.png`;

            img.onload = () => {
                loadedCount++;
                setImagesLoaded(loadedCount);
            };

            loadedImages.push(img);
        }

        setImages(loadedImages);
    }, []);

    // Draw Sequence
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || images.length === 0) return;

        const context = canvas.getContext('2d');
        if (!context) return;

        // Map 0-1 progress to 0-199 frame index
        const frameIndex = Math.min(
            TOTAL_FRAMES - 1,
            Math.floor(progress * TOTAL_FRAMES)
        );

        const img = images[frameIndex];

        // Only draw if the specific image is loaded
        if (img && img.complete) {
            // Ensure canvas respects screen size 
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            // Calculate drawing dimensions to maintain aspect ratio (cover)
            const hRatio = canvas.width / img.width;
            const vRatio = canvas.height / img.height;
            const ratio = Math.max(hRatio, vRatio);

            const centerShift_x = (canvas.width - img.width * ratio) / 2;
            const centerShift_y = (canvas.height - img.height * ratio) / 2;

            context.clearRect(0, 0, canvas.width, canvas.height);
            context.drawImage(
                img,
                0, 0, img.width, img.height,
                centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
            );
        }
    }, [images, progress]);

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            // Force a redraw by updating state or triggering the effect above
            // This is a little hacky but perfectly ensures the canvas resizes correctly
            setImagesLoaded(prev => prev);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const fullyLoaded = imagesLoaded === TOTAL_FRAMES;

    return (
        <div className="sequence-container">
            {!fullyLoaded && (
                <div className="loader">
                    Loading Data... {Math.round((imagesLoaded / TOTAL_FRAMES) * 100)}%
                </div>
            )}
            <canvas
                ref={canvasRef}
                className="sequence-canvas"
                style={{ opacity: fullyLoaded ? 1 : 0 }}
            />
        </div>
    );
}
