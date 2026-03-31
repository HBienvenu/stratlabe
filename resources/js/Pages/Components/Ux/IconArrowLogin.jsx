export default function IconArrowLogin({
    className = "w-4 h-4 transition-transform duration-300 group-hover:translate-x-1",
    strokeWidth = 2.5,
}) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className={className}
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M5 12h14M12 5l7 7-7 7"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}