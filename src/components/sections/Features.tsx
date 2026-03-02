export function Features() {
    const features = [
        {
            title: 'Neural Sync',
            desc: 'Direct biometric interfacing with zero-latency response protocols.',
            icon: '⟡'
        },
        {
            title: 'Quantum Ledger',
            desc: 'Immutable decentralized state management via entangled nodes.',
            icon: '⎈'
        },
        {
            title: 'Holo-Projection',
            desc: 'Volumetric data rendering with spatial awareness and haptic feedback.',
            icon: '◬'
        }
    ];

    return (
        <section className="section features-section">
            <div className="section-inner">
                <div className="section-header">
                    <h2 className="glitch-text" data-text="CORE PROTOCOLS">CORE PROTOCOLS</h2>
                    <p>The foundation of the incoming paradigm.</p>
                </div>

                <div className="features-grid">
                    {features.map((f, i) => (
                        <div className="feature-card" key={i}>
                            <div className="feature-icon">{f.icon}</div>
                            <h3 className="feature-title">{f.title}</h3>
                            <p className="feature-desc">{f.desc}</p>
                            <div className="card-glint"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
