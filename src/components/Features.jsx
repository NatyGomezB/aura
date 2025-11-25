import { useRef, useEffect } from 'react';
import { Bell, Box, Eye, Heart, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
    {
        icon: <Bell className="w-8 h-8 text-aura-accent" />,
        title: "Aviso Sensorial",
        description: "Vibración suave y luz LED recuerdan el momento del cambio cada 3 horas."
    },
    {
        icon: <Box className="w-8 h-8 text-aura-accent" />,
        title: "Organización Clara",
        description: "Compartimentos específicos para limpiar, desechar y reponer."
    },
    {
        icon: <Eye className="w-8 h-8 text-aura-accent" />,
        title: "Guía Visual",
        description: "Indicaciones internas paso a paso para facilitar el proceso."
    },
    {
        icon: <Heart className="w-8 h-8 text-aura-accent" />,
        title: "Materiales Suaves",
        description: "Recubrimiento en velvetin para una experiencia táctil amable."
    },
    {
        icon: <Sparkles className="w-8 h-8 text-aura-accent" />,
        title: "Diseño Inclusivo",
        description: "Pensado para la autonomía y la reducción de ansiedad."
    }
];

export default function Features() {
    const sectionRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        gsap.fromTo(cardsRef.current,
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                }
            }
        );
    }, []);

    return (
        <section ref={sectionRef} className="py-24 px-6 bg-white">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-semibold text-aura-text mb-16 text-center">Características Principales</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            ref={el => cardsRef.current[index] = el}
                            className="bg-aura-gray p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-start gap-4 border border-transparent hover:border-aura-lavender"
                        >
                            <div className="p-3 bg-aura-lavender/30 rounded-xl">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-medium text-aura-text">{feature.title}</h3>
                            <p className="text-aura-text-light">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
