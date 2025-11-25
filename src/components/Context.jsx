import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Context() {
    const sectionRef = useRef(null);

    useEffect(() => {
        gsap.fromTo(sectionRef.current,
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                }
            }
        );
    }, []);

    return (
        <section ref={sectionRef} className="py-24 px-6 max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-semibold text-aura-text mb-8">El Contexto</h2>
            <p className="text-lg md:text-xl text-aura-text-light leading-relaxed max-w-3xl mx-auto">
                AURA nace para apoyar la autonomía menstrual de jóvenes con discapacidad intelectual leve.
                Muchas veces, el proceso de cambio y aseo puede ser confuso o depender de terceros.
                <br /><br />
                <span className="text-aura-accent font-medium">AURA</span> brinda una guía sensorial y organizada para fomentar la independencia, la seguridad y la confianza en sí mismas.
            </p>
        </section>
    );
}
