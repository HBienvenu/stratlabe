export default function StatItem({ stat, index }) {
    return (
        <div
            data-aos="zoom-in"
            data-aos-delay={index * 100}
            className="text-center group"
        >
            <div className="w-14 h-14 rounded-2xl bg-[#78BE20]/10 border border-[#78BE20]/20 flex items-center justify-center mx-auto mb-4 text-[#78BE20] group-hover:bg-[#78BE20]/20 transition-colors">
                {stat.icon}
            </div>

            <p
                className="text-4xl lg:text-5xl font-black text-white mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
            >
                {stat.value}
            </p>

            <p className="text-white/45 text-sm">{stat.label}</p>
        </div>
    );
}
