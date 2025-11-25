import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, FolderOpen } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function ProjectLink() {
    const sectionRef = useRef(null);

    useEffect(() => {
        gsap.fromTo(sectionRef.current,
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 1.2,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                }
            }
        );
    }, []);

    return (
        <section ref={sectionRef} className="py-24 px-6 bg-white">
            <div className="max-w-4xl mx-auto text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-aura-lavender/20 to-aura-accent/20 mb-6">
                    <FolderOpen className="w-10 h-10 text-aura-lavender" />
                </div>

                <h2 className="text-3xl md:text-4xl font-semibold text-aura-text mb-4">
                    ¿Quieres conocer más?
                </h2>

                <p className="text-lg text-aura-text/70 mb-8 max-w-2xl mx-auto">
                    Explora el proceso completo de desarrollo del proyecto AURA, desde la investigación inicial hasta el prototipo final.
                </p>

                <a
                    href="https://drive.google.com/drive/folders/1KixFejZpqQ-uc_y5ezPYPP3Ua6nkO-17"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-aura-lavender to-aura-accent text-white font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                    <span>Ver documentación completa</span>
                    <ExternalLink className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                </a>

                <p className="text-sm text-aura-text/50 mt-6">
                    Se abrirá en una nueva pestaña
                </p>
            </div>
        </section>
    );
}
