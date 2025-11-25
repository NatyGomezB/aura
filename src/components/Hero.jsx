import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
    const heroRef = useRef(null);
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline();
        tl.fromTo(titleRef.current,
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 1.5, ease: "power3.out" }
        )
            .fromTo(subtitleRef.current,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
                "-=1"
            );
    }, []);

    return (
        <section ref={heroRef} className="h-screen flex flex-col justify-center items-center bg-aura-gray relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-aura-lavender/30 to-transparent pointer-events-none" />
            <div className="z-10 text-center px-4">
                <h1 ref={titleRef} className="text-8xl md:text-9xl font-bold text-aura-accent tracking-tighter mb-6">
                    AURA
                </h1>
                <p ref={subtitleRef} className="text-xl md:text-2xl text-aura-text-light font-light tracking-wide">
                    Autonomía menstrual con apoyo sensorial
                </p>
            </div>

            {/* Decorative soft circles */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-aura-lavender rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
            <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />
        </section>
    );
}
