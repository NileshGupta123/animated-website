import { useRef } from 'react';

// Using a custom hook within the file for the 3D tilt math
function useTilt(ref: React.RefObject<HTMLDivElement | null>) {
    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;

        // Get bounding client rect to calculate mouse position relative to center
        const rect = ref.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        // The divisor dictates how dramatic the tilt is (higher = less tilt)
        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;

        ref.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

        // Optional: Add a subtle glare effect
        const glare = ref.current.querySelector('.project-glare') as HTMLDivElement;
        if (glare) {
            glare.style.transform = `translate(${x}px, ${y}px)`;
            glare.style.opacity = '0.4';
        }
    };

    const handleMouseLeave = () => {
        if (!ref.current) return;
        ref.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;

        const glare = ref.current.querySelector('.project-glare') as HTMLDivElement;
        if (glare) {
            glare.style.opacity = '0';
        }
    };

    return { handleMouseMove, handleMouseLeave };
}

interface ProjectCardProps {
    title: string;
    category: string;
    year: string;
    imageColor: string;
}

function ProjectCard({ title, category, year, imageColor }: ProjectCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const { handleMouseMove, handleMouseLeave } = useTilt(cardRef);

    return (
        <div
            ref={cardRef}
            className="project-card"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div className="project-glare" />
            <div className="project-image" style={{ background: imageColor }}>
                <span className="project-watermark">ARCHIVE//</span>
            </div>
            <div className="project-info">
                <span className="project-meta">{category} // {year}</span>
                <h3 className="project-title">{title}</h3>
            </div>
        </div>
    );
}

export function Projects() {
    const projects = [
        { title: 'Project Euler', category: 'Backend Architecture', year: '2026', color: 'linear-gradient(45deg, #0a192f, #112240)' },
        { title: 'Neon Syntax', category: 'Frontend Interface', year: '2025', color: 'linear-gradient(45deg, #020c1b, #0a192f)' },
        { title: 'Data Foundry', category: 'Fullstack Platform', year: '2025', color: 'linear-gradient(45deg, #112240, #233554)' },
    ];

    return (
        <section id="projects" className="section projects-section">
            <div className="section-inner">
                <div className="section-header">
                    <h2 className="glitch-text" data-text="SECURE ARCHIVES">SECURE ARCHIVES</h2>
                    <p>Decrypted portfolio deployments.</p>
                </div>

                <div className="projects-grid">
                    {projects.map((p, i) => (
                        <ProjectCard key={i} title={p.title} category={p.category} year={p.year} imageColor={p.color} />
                    ))}
                </div>
            </div>
        </section>
    );
}
