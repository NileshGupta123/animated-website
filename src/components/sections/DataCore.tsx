export function DataCore() {
    return (
        <section className="section datacore-section">
            <div className="section-inner">
                <div className="datacore-layout">
                    <div className="datacore-content">
                        <h2 className="glitch-text" data-text="DATA CORE UPLINK">DATA CORE UPLINK</h2>
                        <p>
                            Monitoring exabytes of encrypted telemetry.
                            The Nexify core processes real-time global consciousness streams,
                            optimizing reality rendering dynamically.
                        </p>
                        <ul className="data-stats">
                            <li>
                                <span className="stat-label">BANDWIDTH</span>
                                <span className="stat-value">994 YB/s</span>
                            </li>
                            <li>
                                <span className="stat-label">LATENCY</span>
                                <span className="stat-value">0.001ms</span>
                            </li>
                            <li>
                                <span className="stat-label">INTEGRITY</span>
                                <span className="stat-value">100%</span>
                            </li>
                        </ul>
                    </div>

                    <div className="datacore-visual">
                        <div className="data-grid-anim">
                            {Array.from({ length: 16 }).map((_, i) => (
                                <div key={i} className="grid-cell" style={{ animationDelay: `${Math.random() * 2}s` }}></div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
