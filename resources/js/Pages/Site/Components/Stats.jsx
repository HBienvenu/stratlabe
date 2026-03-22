import StatItem from "./SubComponents/StatItem";
import IconUsers from "../../Components/Ux/IconUsers";
import IconCoins from "../../Components/Ux/IconCoins";
import IconTrendUp from "../../Components/Ux/IconTrendUp";
import IconShield from "../../Components/Ux/IconShield";

export default function Stats() {
    const stats = [
        {
            value: "500+",
            label: "Commerçants financés",
            icon: <IconUsers />,
        },
        {
            value: "170M+",
            label: "FCFA décaissés",
            icon: <IconCoins />,
        },
        {
            value: "98%",
            label: "Taux de remboursement",
            icon: <IconTrendUp />,
        },
        {
            value: "3 ans",
            label: "D'expertise terrain",
            icon: <IconShield />,
        },
    ];

    return (
        <section className="py-20 bg-[#0D3320] dark:bg-gray-950 relative overflow-hidden transition-colors duration-300">
            {/* Background grid */}
            <div
                className="absolute inset-0 opacity-[0.04] pointer-events-none"
                style={{
                    backgroundImage:
                        "linear-gradient(#78BE20 1px, transparent 1px), linear-gradient(90deg, #78BE20 1px, transparent 1px)",
                    backgroundSize: "50px 50px",
                }}
            />

            <div className="relative max-w-7xl mx-auto px-5 lg:px-10">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
                    {stats.map((stat, index) => (
                        <StatItem key={index} stat={stat} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
