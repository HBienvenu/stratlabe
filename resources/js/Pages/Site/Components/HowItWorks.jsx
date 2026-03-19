import HowItWorksStep from "./SubComponents/HowItWorksStep";

export default function HowItWorks() {
    const steps = [
        {
            num: "01",
            title: "Soumettez votre demande",
            desc: "Remplissez le formulaire d'adhésion en ligne avec vos informations personnelles et professionnelles.",
            color: "#78BE20",
        },
        {
            num: "02",
            title: "Étude de votre dossier",
            desc: "Notre équipe analyse votre profil et évalue votre éligibilité au financement dans les plus brefs délais.",
            color: "#1A6644",
        },
        {
            num: "03",
            title: "Obtention du prêt",
            desc: "Après validation, votre financement est débloqué par unités selon le plan convenu avec notre équipe.",
            color: "#3DAF7A",
        },
        {
            num: "04",
            title: "Remboursement quotidien",
            desc: "Votre collecteur passe chaque jour recueillir votre remboursement. Chaque paiement alimente votre épargne.",
            color: "#A8D428",
        },
    ];

    return (
        <section
            id="fonctionnement"
            className="py-28 bg-white dark:bg-gray-800 transition-colors duration-300"
        >
            <div className="max-w-7xl mx-auto px-5 lg:px-10">
                {/* Header */}
                <div className="text-center mb-20" data-aos="fade-up">
                    <span className="inline-block text-[#78BE20] text-xs font-bold tracking-[0.3em] uppercase mb-4">
                        Processus simple
                    </span>

                    <h2
                        className="text-4xl lg:text-5xl font-black text-[#0D3320] dark:text-white"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                        Comment ça{" "}
                        <span className="text-[#78BE20]">fonctionne</span> ?
                    </h2>

                    <p className="mt-5 text-[#0D3320]/55 dark:text-gray-400 text-lg max-w-xl mx-auto">
                        Un processus simple et transparent en 4 étapes pour
                        accéder au financement dont vous avez besoin.
                    </p>
                </div>

                {/* Steps */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
                    <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-[#78BE20]/30 to-transparent" />

                    {steps.map((step, index) => (
                        <HowItWorksStep key={index} step={step} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
