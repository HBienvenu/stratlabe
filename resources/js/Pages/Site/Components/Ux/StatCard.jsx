export default function StatCard({ label, value, bg, text, border = false }) {
    return (
        <div
            className={`rounded-2xl p-4 sm:p-7 flex flex-col justify-between aspect-square ${
                border
                    ? "border-2 border-[#0D3320]/10 dark:border-gray-600"
                    : ""
            }`}
            style={{ background: bg }}
        >
            <p
                className="text-2xl sm:text-4xl font-black"
                style={{
                    color: text,
                    fontFamily: "'Playfair Display', serif",
                }}
            >
                {value}
            </p>
            <p
                className="text-xs sm:text-sm font-medium opacity-70"
                style={{ color: text }}
            >
                {label}
            </p>
        </div>
    );
}
