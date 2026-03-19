import { useEffect } from "react";
import { animate } from "animejs";

const CONTACT_ITEMS = [
    { icon: "📍", label: "Adresse", value: "Abomey-Calavi, Bénin" },
    { icon: "📞", label: "Téléphone", value: "+229 01 96 36 27 71" },
    { icon: "✉️", label: "Email", value: "cabinet@stratlabe.com" },
];

export default function Contact() {
    useEffect(() => {
        const cards = document.querySelectorAll(".contact-card");

        cards.forEach((card) => {
            card.addEventListener("mouseenter", () => {
                animate(card, {
                    scale: 1.05,
                    boxShadow: "0 4px 16px rgba(120,190,32,0.07)",
                    duration: 200,
                    ease: "easeOutCubic",
                });
            });

            card.addEventListener("mouseleave", () => {
                animate(card, {
                    scale: 1,
                    boxShadow: "0 0px 0px rgba(0,0,0,0)",
                    duration: 200,
                    ease: "easeOutElastic(1, 0.6)",
                });
            });
        });
    }, []);

    return (
        <section
            id="contact"
            className="py-16 bg-white dark:bg-gray-800 transition-colors duration-300"
        >
            <div className="max-w-7xl mx-auto px-5 lg:px-10">
                {/* Header */}
                <div className="text-center mb-16" data-aos="fade-up">
                    <span className="inline-block text-[#78BE20] text-xs font-bold tracking-[0.3em] uppercase mb-4">
                        Contactez-nous
                    </span>
                    <h2
                        className="text-3xl lg:text-4xl font-black text-[#0D3320] dark:text-white"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                        Nous sommes à votre{" "}
                        <span className="text-[#78BE20]">écoute</span>
                    </h2>
                </div>

                {/* Cards */}
                <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                    {CONTACT_ITEMS.map((c, i) => (
                        <div
                            key={i}
                            data-aos="fade-up"
                            data-aos-delay={i * 100}
                            className="contact-card bg-[#F0F7F1] dark:bg-gray-700 rounded-2xl p-8 text-center cursor-default"
                        >
                            <div className="text-4xl mb-4">{c.icon}</div>
                            <p className="text-[#78BE20] text-xs font-bold tracking-widest uppercase mb-2">
                                {c.label}
                            </p>
                            <p className="text-[#0D3320] dark:text-white font-semibold">
                                {c.value}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
