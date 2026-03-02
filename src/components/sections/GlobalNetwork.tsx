export function GlobalNetwork() {
    return (
        <section className="section network-section">
            <div className="section-inner">
                <div className="network-header">
                    <h2>PLANETARY COVERAGE</h2>
                    <p>Over 8B nodes communicating universally in real-time.</p>
                </div>

                <div className="network-visual">
                    <div className="globe">
                        {/* abstract glowing orb representing earth network */}
                        <div className="globe-core"></div>
                        <div className="globe-ring x-axis"></div>
                        <div className="globe-ring y-axis"></div>
                        <div className="globe-ring z-axis"></div>
                    </div>
                    <div className="network-nodes">
                        <span className="node n1" />
                        <span className="node n2" />
                        <span className="node n3" />
                        <span className="node n4" />
                        <span className="node n5" />
                    </div>
                </div>

                <div className="network-features-grid">
                    <div className="net-feature">
                        <h4>Edge Compute</h4>
                        <p>Sub-millisecond latency processing at the network edge.</p>
                    </div>
                    <div className="net-feature">
                        <h4>Auto-Scaling</h4>
                        <p>Dynamic node provisioning based on predictive demand.</p>
                    </div>
                    <div className="net-feature">
                        <h4>Self-Healing</h4>
                        <p>AI-driven fault tolerance and automatic rerouting.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
