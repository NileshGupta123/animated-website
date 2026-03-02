export function TechStack() {
    // We duplicate the list to create a seamless infinite scroll loop
    const techList = [
        'REACT', 'TYPESCRIPT', 'THREE.JS', 'WEBGL',
        'NEXT.JS', 'NODE.JS', 'RUST', 'VITE'
    ];

    const duplicatedTech = [...techList, ...techList];

    return (
        <section id="tech-stack" className="section tech-stack-section">
            <div className="section-header">
                <h2 className="glitch-text" data-text="SYSTEM COMPATIBILITY">SYSTEM COMPATIBILITY</h2>
                <p>Fluent frameworks integrated in the global node.</p>
            </div>

            <div className="marquee-container">
                <div className="marquee-content">
                    {duplicatedTech.map((tech, i) => (
                        <div className="tech-item" key={i}>
                            <span className="tech-bullet">⟡</span>
                            {tech}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
