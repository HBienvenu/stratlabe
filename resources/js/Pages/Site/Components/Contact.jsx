const CONTACT_ITEMS = [
    { icon: "📍", label: "Adresse", value: "Cotonou, Bénin" },
    { icon: "📞", label: "Téléphone", value: "+229 00 00 00 00" },
    { icon: "✉️", label: "Email", value: "contact@microfinance.bj" },
];

export default function Contact() {
    return (
        <section
            id="contact"
            className="py-24 bg-white dark:bg-gray-800 transition-colors duration-300"
        >
            <div className="max-w-7xl mx-auto px-5 lg:px-10">
                {/* Header */}
                <div className="text-center mb-16" data-aos="fade-up">
                    <span className="inline-block text-[#78BE20] text-xs font-bold tracking-[0.3em] uppercase mb-4">
                        Contactez-nous
                    </span>
                    <h2
                        className="text-4xl lg:text-5xl font-black text-[#0D3320] dark:text-white"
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
                            className="bg-[#F0F7F1] dark:bg-gray-700 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow"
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
