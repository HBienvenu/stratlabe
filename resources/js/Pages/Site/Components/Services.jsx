import ServiceCard from "./SubComponents/ServiceCard";

import IconCoins from "../../Components/Ux/IconCoins";
import IconCalendar from "../../Components/Ux/IconCalendar";
import IconPiggy from "../../Components/Ux/IconPiggy";
import IconTrendUp from "../../Components/Ux/IconTrendUp";
import IconShield from "../../Components/Ux/IconShield";
import IconUsers from "../../Components/Ux/IconUsers";
import IconCheck from "../../Components/Ux/IconCheck";

export default function Services() {
    const services = [
        {
            icon: <IconCoins />,
            title: "Octroi de prêts",
            desc: "Bénéficiez de financements par unités adaptées à votre capacité de remboursement. Processus rapide et transparent.",
            features: [
                "Demande en ligne",
                "Étude de dossier",
                "Déblocage rapide",
            ],
            color: "#78BE20",
            checkIcon: <IconCheck />,
        },
        {
            icon: <IconCalendar />,
            title: "Collecte journalière",
            desc: "Nos collecteurs se déplacent chaque jour pour recueillir vos remboursements, sans perturber votre activité.",
            features: [
                "Collecte à domicile",
                "Reçu numérique",
                "Suivi en temps réel",
            ],
            color: "#1A6644",
            checkIcon: <IconCheck />,
        },
        {
            icon: <IconPiggy />,
            title: "Système d'épargne",
            desc: "Chaque remboursement effectué alimente automatiquement votre compte d'épargne personnel.",
            features: [
                "Épargne automatique",
                "Solde consultable",
                "Historique détaillé",
            ],
            color: "#3DAF7A",
            checkIcon: <IconCheck />,
        },
        {
            icon: <IconTrendUp />,
            title: "Suivi financier",
            desc: "Consultez en temps réel l'état de votre prêt et votre progression.",
            features: [
                "Tableau de bord",
                "Historique complet",
                "Notifications",
            ],
            color: "#3DAF7A",
            checkIcon: <IconCheck />,
        },
        {
            icon: <IconShield />,
            title: "Sécurité & Transparence",
            desc: "Toutes les opérations sont horodatées et traçables.",
            features: [
                "Données chiffrées",
                "Logs d'accès",
                "Double validation",
            ],
            color: "#2E9E6B",
            checkIcon: <IconCheck />,
        },
        {
            icon: <IconUsers />,
            title: "Accompagnement dédié",
            desc: "Un collecteur attitré vous accompagne tout au long de votre parcours.",
            features: [
                "Conseils personnalisés",
                "Support réactif",
                "Suivi terrain",
            ],
            color: "#A8D428",
            checkIcon: <IconCheck />,
        },
    ];

    return (
        <section
            id="services"
            className="py-28 bg-[#F0F7F1] dark:bg-gray-900 transition-colors duration-300"
        >
            <div className="max-w-7xl mx-auto px-5 lg:px-10">
                {/* Header */}
                <div className="text-center mb-20" data-aos="fade-up">
                    <span className="inline-block text-[#78BE20] text-xs font-bold tracking-[0.3em] uppercase mb-4">
                        Ce que nous offrons
                    </span>
                    <h2
                        className="text-4xl lg:text-5xl font-black text-[#0D3320] dark:text-white"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                        Nos services{" "}
                        <span className="text-[#78BE20]">financiers</span>
                    </h2>
                    <p className="mt-5 text-[#0D3320]/55 dark:text-gray-400 text-lg max-w-xl mx-auto leading-relaxed">
                        Une gamme complète de solutions pensées pour accompagner
                        les petits commerçants.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <ServiceCard
                            key={index}
                            service={service}
                            index={index}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
