import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const images = [
    { src: "/assets/images/producto_solo.png", alt: "AURA Vista General" },
    { src: "/assets/images/prodcuto_expo_abierto.png", alt: "AURA Abierto" },
    { src: "/assets/images/producto_expo_cerrado.png", alt: "AURA Cerrado" },
    { src: "/assets/images/producto_cerrado_usuario.png", alt: "AURA en Uso" }
];

export default function Prototype() {
    const sectionRef = useRef(null);
    const [selectedIndex, setSelectedIndex] = useState(null);

    useEffect(() => {
        gsap.fromTo(sectionRef.current,
            { opacity: 0 },
            {
                opacity: 1,
                duration: 1.5,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                }
            }
        );
    }, []);

    const openLightbox = (index) => {
        setSelectedIndex(index);
    };

    const closeLightbox = () => {
        setSelectedIndex(null);
    };

    const nextImage = (e) => {
        e.stopPropagation();
        setSelectedIndex((prev) => (prev + 1) % images.length);
    };

    const prevImage = (e) => {
        e.stopPropagation();
        setSelectedIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
        <section ref={sectionRef} className="py-24 px-6 bg-white relative">
            <div className="max-w-6xl mx-auto text-center">
                <h2 className="text-3xl md:text-4xl font-semibold text-aura-text mb-12">Prototipo AURA</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {images.map((img, index) => (
                        <div
                            key={index}
                            className="aspect-video bg-aura-gray rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 cursor-pointer group"
                            onClick={() => openLightbox(index)}
                        >
                            <img
                                src={img.src}
                                alt={img.alt}
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                <span className="text-white font-medium px-4 py-2 bg-black/30 rounded-full backdrop-blur-sm">Ver completo</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox Modal */}
            {selectedIndex !== null && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-fade-in"
                    onClick={closeLightbox}
                >
                    <button
                        className="absolute top-6 right-6 text-white hover:text-aura-lavender transition-colors z-50"
                        onClick={closeLightbox}
                    >
                        <X size={32} />
                    </button>

                    <button
                        className="absolute left-4 md:left-8 text-white/70 hover:text-white transition-colors z-50 p-2 hover:bg-white/10 rounded-full"
                        onClick={prevImage}
                    >
                        <ChevronLeft size={48} />
                    </button>

                    <img
                        src={images[selectedIndex].src}
                        alt={images[selectedIndex].alt}
                        className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl animate-scale-up select-none"
                        onClick={(e) => e.stopPropagation()}
                    />

                    <button
                        className="absolute right-4 md:right-8 text-white/70 hover:text-white transition-colors z-50 p-2 hover:bg-white/10 rounded-full"
                        onClick={nextImage}
                    >
                        <ChevronRight size={48} />
                    </button>

                    <div className="absolute bottom-6 left-0 right-0 text-center text-white/60 text-sm">
                        {selectedIndex + 1} / {images.length}
                    </div>
                </div>
            )}
        </section>
    );
}
