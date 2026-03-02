export function FooterCTA() {
    return (
        <footer className="footer-cta">
            <div className="footer-content">
                <h2 className="glitch-text" data-text="INITIALIZE SEQUENCE">INITIALIZE SEQUENCE</h2>
                <p>Join the Nexify network today. The horizon awaits.</p>
                <div className="cta-features">
                    <span>✓ Zero Trust Architecture</span>
                    <span>✓ 100% Carbon Neutral</span>
                    <span>✓ Quantum Secure</span>
                </div>
                <button className="cyber-button">
                    ENTER SYSTEM
                    <span className="btn-glint"></span>
                </button>
            </div>

            <div className="footer-bottom">
                <span>sys.ver 9.0.4</span>
                <div className="status-indicator">
                    <span className="dot"></span>
                    ONLINE
                </div>
                <span>&copy; 2026 NEXIFY</span>
            </div>
        </footer>
    );
}
