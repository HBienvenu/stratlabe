import IconCheck from "../../../Components/Ux/IconCheck";

export default function FeatureItem({ children }) {
    return (
        <li className="flex items-start gap-3 text-[#0D3320]/75 dark:text-gray-300 text-sm">
            <span className="w-5 h-5 rounded-full bg-[#78BE20]/20 text-[#78BE20] flex items-center justify-center flex-shrink-0 mt-0.5">
                <IconCheck />
            </span>
            {children}
        </li>
    );
}
