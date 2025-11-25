import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
    { id: 1, title: "Alerta", desc: "AURA vibra y se ilumina suavemente." },
    { id: 2, title: "Apertura", desc: "Abre el estuche y sigue la guía visual." },
    { id: 3, title: "Cambio", desc: "Usa los compartimentos para el aseo." },
    { id: 4, title: "Reposición", desc: "Guarda lo necesario y cierra AURA." }
];

export default function HowItWorks() {
    const sectionRef = useRef(null);

    useEffect(() => {
        gsap.fromTo(".step-item",
            { opacity: 0, x: -20 },
            {
                opacity: 1,
                x: 0,
                duration: 0.8,
                stagger: 0.2,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                }
            }
        );
    }, []);

    return (
        <section ref={sectionRef} className="py-24 px-6 bg-aura-lavender/10">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-semibold text-aura-text mb-16 text-center">Cómo funciona</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {steps.map((step) => (
                        <div key={step.id} className="step-item flex flex-col items-center text-center gap-4">
                            <div className="w-16 h-16 rounded-full bg-aura-accent text-white flex items-center justify-center text-2xl font-bold shadow-lg shadow-aura-accent/20">
                                {step.id}
                            </div>
                            <h3 className="text-xl font-medium text-aura-text">{step.title}</h3>
                            <p className="text-aura-text-light">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
