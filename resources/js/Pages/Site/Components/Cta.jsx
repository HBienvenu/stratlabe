import { Link } from "@inertiajs/react";

const IconArrow = () => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-5 h-5"
    >
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
    </svg>
);

export default function CTA() {
    return (
        <section className="py-24 bg-[#0D3320] dark:bg-gray-950 relative overflow-hidden transition-colors duration-300">
            {/* Background blobs */}
            <div className="absolute inset-0 pointer-events-none">
                <div
                    className="absolute top-0 left-1/4 w-72 h-72 rounded-full opacity-10"
                    style={{
                        background:
                            "radial-gradient(circle, #78BE20 0%, transparent 70%)",
                    }}
                />
                <div
                    className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full opacity-5"
                    style={{
                        background:
                            "radial-gradient(circle, #1A6644 0%, transparent 70%)",
                    }}
                />
            </div>

            <div className="relative max-w-3xl mx-auto px-5 text-center">
                <div data-aos="fade-up">
                    <span className="inline-block text-[#78BE20] text-xs font-bold tracking-[0.3em] uppercase mb-6">
                        Rejoignez-nous
                    </span>
                    <h2
                        className="text-4xl lg:text-5xl font-black text-white leading-tight mb-6"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                        Prêt à financer votre{" "}
                        <span className="text-[#78BE20]">
                            activité commerciale
                        </span>{" "}
                        ?
                    </h2>
                    <p className="text-white/50 text-lg mb-10 leading-relaxed">
                        Soumettez votre demande en ligne dès aujourd'hui et
                        faites partie des centaines de commerçants qui nous font
                        déjà confiance.
                    </p>
                    <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
                        <Link
                            href="/adhesion"
                            className="group flex items-center justify-center gap-3 bg-gradient-to-r from-[#78BE20] to-[#9AD435] text-[#0D3320] font-bold px-8 py-4 rounded-xl text-sm hover:shadow-[0_8px_30px_rgba(120,190,32,0.45)] transition-all duration-300 hover:-translate-y-0.5"
                        >
                            Déposer ma demande d'adhésion
                            <span className="group-hover:translate-x-1 transition-transform">
                                <IconArrow />
                            </span>
                        </Link>
                        <Link
                            href="/login"
                            className="flex items-center justify-center gap-3 border border-white/20 text-white font-medium px-8 py-4 rounded-xl text-sm hover:border-[#78BE20]/50 hover:bg-white/5 transition-all duration-300"
                        >
                            J'ai déjà un compte
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
