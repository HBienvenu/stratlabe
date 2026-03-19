export default function HowItWorksStep({ step, index }) {
    return (
        <div
            data-aos="fade-up"
            data-aos-delay={index * 120}
            className="relative text-center group"
        >
            <div
                className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-6 border-2 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg bg-white dark:bg-gray-800 z-10 relative"
                style={{
                    borderColor: step.color,
                    color: step.color,
                    boxShadow: `0 0 0 4px ${step.color}15`,
                }}
            >
                <span className="text-lg font-black">{step.num}</span>
            </div>

            <h3
                className="text-[#0D3320] dark:text-white font-bold text-base mb-3"
                style={{ fontFamily: "'Playfair Display', serif" }}
            >
                {step.title}
            </h3>

            <p className="text-[#0D3320]/55 dark:text-gray-400 text-sm leading-relaxed">
                {step.desc}
            </p>
        </div>
    );
}
