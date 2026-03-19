import { gsap } from "gsap";
import { useEffect } from "react";

export default function useSmoothScroll() {
    useEffect(() => {
        import("gsap/ScrollToPlugin").then(({ ScrollToPlugin }) => {
            gsap.registerPlugin(ScrollToPlugin);
        });
    }, []);

    const scrollTo = (href) => {
        const target = document.querySelector(href);
        if (!target) return;
        const top = target.getBoundingClientRect().top + window.scrollY - 80;
        gsap.to(window, {
            scrollTo: { y: top, autoKill: false },
            duration: 1.1,
            ease: "power4.inOut",
        });
    };

    return scrollTo;
}
