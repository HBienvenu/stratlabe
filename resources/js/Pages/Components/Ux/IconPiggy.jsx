export default function IconPiggy({ className = "w-6 h-6" }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={className}
        >
            <path d="M21 13c0 4-4 7-9 7s-9-3-9-7 4-7 9-7 9 3 9 7z" />
            <circle cx="9" cy="10" r="1" />
            <circle cx="15" cy="10" r="1" />
            <path d="M9 15c1 1 4 1 5 0" />
            <path d="M17 7l1-3 2 1" />
        </svg>
    );
}
