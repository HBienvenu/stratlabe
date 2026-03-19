export default function ServiceCard({ service, index }) {
    return (
        <div
            data-aos="fade-up"
            data-aos-delay={index * 80}
            className="group bg-white dark:bg-gray-800 rounded-2xl p-7 border border-[#0D3320]/5 dark:border-gray-700 hover:shadow-[0_20px_60px_rgba(13,51,32,0.12)] dark:hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)] hover:-translate-y-2 transition-all duration-400 cursor-default"
        >
            {/* Icon */}
            <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{
                    background: `${service.color}18`,
                    color: service.color,
                }}
            >
                {service.icon}
            </div>

            {/* Title */}
            <h3
                className="text-[#0D3320] dark:text-white font-bold text-lg mb-3"
                style={{ fontFamily: "'Playfair Display', serif" }}
            >
                {service.title}
            </h3>

            {/* Description */}
            <p className="text-[#0D3320]/55 dark:text-gray-400 text-sm leading-relaxed mb-5">
                {service.desc}
            </p>

            {/* Features */}
            <ul className="flex flex-col gap-2">
                {service.features.map((feature, i) => (
                    <li
                        key={i}
                        className="flex items-center gap-2.5 text-xs text-[#0D3320]/70 dark:text-gray-400 font-medium"
                    >
                        <span
                            className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                            style={{
                                background: `${service.color}20`,
                                color: service.color,
                            }}
                        >
                            {service.checkIcon}
                        </span>
                        {feature}
                    </li>
                ))}
            </ul>
        </div>
    );
}
