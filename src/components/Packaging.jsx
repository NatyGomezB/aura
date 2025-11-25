import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Placeholder images - you can replace these paths with your actual images
const packagingImages = [
    { src: "/assets/images/empaque/empaque_producto.jpeg", alt: "Empaque AURA con Producto" },
    { src: "/assets/images/empaque/empaque_plegado.jpeg", alt: "Empaque AURA Plegado" },
    { src: "/assets/images/empaque/empaque_estanteria.jpeg", alt: "Empaque AURA en Estantería" }
];

export default function Packaging() {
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
        <section ref={sectionRef} className="py-24 px-6 bg-aura-gray">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-semibold text-aura-text text-center mb-4">
                    Empaque del Producto y Desarrollo
                </h2>
                <p className="text-center text-aura-text/70 mb-12 max-w-2xl mx-auto">
                    Descubre el cuidadoso diseño del empaque de AURA, pensado para proteger y presentar el producto de manera accesible.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {packagingImages.map((img, index) => (
                        <div
                            key={index}
                            className="aspect-square bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group"
                        >
                            <img
                                src={img.src}
                                alt={img.alt}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                onError={(e) => {
                                    // Fallback for missing images
                                    e.target.style.display = 'none';
                                    e.target.parentElement.innerHTML = `
                                        <div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-aura-lavender/20 to-aura-accent/20">
                                            <div class="text-center p-6">
                                                <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-aura-lavender/30 flex items-center justify-center">
                                                    <svg class="w-8 h-8 text-aura-lavender" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                                    </svg>
                                                </div>
                                                <p class="text-aura-text/50 text-sm">Imagen ${index + 1}</p>
                                                <p class="text-aura-text/30 text-xs mt-1">Pendiente de agregar</p>
                                            </div>
                                        </div>
                                    `;
                                }}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
