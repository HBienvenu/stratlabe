import FeatureItem from "./SubComponents/FeatureItem";
import StatCard from "../../Components/Ux/StatCard";

export default function AboutSection() {
    const features = [
        "Processus entièrement digitalisé et sécurisé",
        "Collecteurs de terrain disponibles 7j/7",
        "Système d'épargne automatique intégré",
        "Tableau de bord personnel pour chaque commerçant",
    ];

    const stats = [
        {
            label: "Prêts accordés",
            value: "500+",
            bg: "#0D3320",
            text: "white",
        },
        {
            label: "FCFA décaissés",
            value: "170M+",
            bg: "#78BE20",
            text: "#0D3320",
        },
        {
            label: "Collecteurs actifs",
            value: "20+",
            bg: "#1A6644",
            text: "white",
        },
        {
            label: "Années d'expérience",
            value: "3+",
            bg: "#F0F7F1",
            text: "#0D3320",
            border: true,
        },
    ];

    return (
        <section
            id="apropos"
            className="py-20 bg-[#F0F7F1] dark:bg-gray-900 transition-colors duration-300"
        >
            <div className="max-w-7xl mx-auto px-5 lg:px-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Texte */}
                    <div data-aos="fade-right">
                        <span className="inline-block text-[#78BE20] text-xs font-bold tracking-[0.3em] uppercase mb-4">
                            Notre institution
                        </span>

                        <h2
                            className="text-3xl lg:text-4xl font-black text-[#0D3320] dark:text-white leading-tight mb-6"
                            style={{
                                fontFamily: "'Playfair Display', serif",
                            }}
                        >
                            Au service des{" "}
                            <span className="text-[#78BE20]">commerçants</span>{" "}
                            depuis des années
                        </h2>

                        <p className="text-[#0D3320]/60 dark:text-gray-400 mb-5">
                            Notre institution de microfinance a été fondée avec
                            une vision claire : permettre aux petits commerçants
                            d'accéder facilement à des financements adaptés.
                        </p>

                        <p className="text-[#0D3320]/60 dark:text-gray-400 mb-8">
                            Grâce à une application numérique performante, nous
                            digitalisons chaque étape pour garantir transparence
                            et confiance.
                        </p>

                        <ul className="flex flex-col gap-4">
                            {features.map((item, i) => (
                                <FeatureItem key={i}>{item}</FeatureItem>
                            ))}
                        </ul>
                    </div>

                    {/* Statistiques */}
                    <div
                        data-aos="fade-left"
                        className="grid grid-cols-2 gap-4"
                    >
                        {stats.map((card, i) => (
                            <StatCard key={i} {...card} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
