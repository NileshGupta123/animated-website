export function Navbar() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <nav className="navbar">
            <div className="nav-inner">
                <div className="nav-logo" onClick={scrollToTop}>
                    <span className="logo-icon">⟡</span>
                    Nexify
                </div>

                <ul className="nav-links">
                    <li><a href="#features">Protocols</a></li>
                    <li><a href="#tech-stack">Tech</a></li>
                    <li><a href="#projects">Archives</a></li>
                </ul>

                <button className="nav-cta">CONNECT</button>
            </div>
        </nav>
    );
}
