interface ParallaxOverlayProps {
    progress: number;
}

export function ParallaxOverlay({ progress }: ParallaxOverlayProps) {
    // Translate UI elements out of the viewport as we progress down the scroll

    // Title stays for 20% scroll, then fades out and moves up
    const titleOpacity = Math.max(1 - progress * 5, 0);
    const titleY = progress * -500; // moves up quickly

    // Subtitle
    const subtitleY = progress * -300; // moves up slower

    // Holographic Data overlays - slowly fade in, then out
    // Math curve representing entry -> stay -> exit
    const hologramOpacity = progress < 0.2 ? 0 :
        progress < 0.5 ? (progress - 0.2) * 3 :
            progress < 0.8 ? 1 :
                Math.max(1 - (progress - 0.8) * 5, 0);

    const ringRotation = progress * 360; // Rotate one full turn
    const ringScale = 1 + progress * 0.5;

    return (
        <div className="parallax-overlay">

            <div
                className="parallax-title-group"
                style={{
                    opacity: titleOpacity,
                    transform: `translate3d(0, ${titleY}px, 0)`
                }}
            >
                <h1 className="hero-title">Nexify</h1>
                <p className="hero-subtitle" style={{ transform: `translate3d(0, ${progress * 100}px, 0)` }}>
                    Powering the decentralized web of 2026.
                </p>
            </div>

            <div
                className="hologram-ui"
                style={{
                    opacity: hologramOpacity,
                    transform: `translate3d(0, ${subtitleY}px, 0) scale(${ringScale}) rotate(${ringRotation}deg)`
                }}
            >
                <div className="holo-ring holo-ring-outer" />
                <div className="holo-ring holo-ring-inner" style={{ transform: `rotate(${-ringRotation * 2}deg)` }} />
            </div>

            {/* Floating datastream text scattered across screen */}
            <div
                className="datastream right-side"
                style={{
                    opacity: hologramOpacity,
                    transform: `translate3d(0, ${progress * -800}px, 0)`
                }}
            >
                <span>SYS.STATUS: OPTIMAL</span>
                <span>GEO.SYNC: ESTABLISHED</span>
                <span>LATENCY: 0.04ms</span>
            </div>

        </div>
    );
}
