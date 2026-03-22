export default function StatCard({ label, value, bg, text, border = false }) {
    return (
        <div
            className={`relative rounded-2xl p-4 sm:p-6 flex flex-col justify-between aspect-square overflow-hidden group
                ${border ? "border-2 border-[#0D3320]/10 dark:border-gray-600" : ""}`}
            style={{ background: bg }}
        >
            {/* Cercle décoratif en arrière-plan */}
            <div
                className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full opacity-10 transition-transform duration-500 group-hover:scale-150"
                style={{ background: text === "white" ? "#ffffff" : "#0D3320" }}
            />
            {/* Petit accent en haut à droite */}
            <div
                className="absolute top-4 right-4 w-1.5 h-1.5 rounded-full opacity-40"
                style={{ background: text === "white" ? "#ffffff" : "#0D3320" }}
            />

            {/* Valeur */}
            <p
                className="text-2xl sm:text-4xl font-black leading-none relative z-10"
                style={{ color: text, fontFamily: "'Playfair Display', serif" }}
            >
                {value}
            </p>

            {/* Label + ligne décorative */}
            <div className="relative z-10">
                <div
                    className="w-6 h-[2px] mb-2 rounded-full opacity-30"
                    style={{
                        background: text === "white" ? "#ffffff" : "#0D3320",
                    }}
                />
                <p
                    className="text-xs sm:text-sm font-medium leading-snug"
                    style={{ color: text, opacity: 0.75 }}
                >
                    {label}
                </p>
            </div>
        </div>
    );
}
