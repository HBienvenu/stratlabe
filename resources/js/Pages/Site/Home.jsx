import { Head, Link } from "@inertiajs/react";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "../Layouts/Site/Navbar";
import Hero from "../Site/Components/Hero";
import Services from "../Site/Components/Services";
import Stats from "../Site/Components/Stats";
import HowItWorks from "../Site/Components/HowItWorks";
import About from "../Site/Components/About";
import CTA from "../Site/Components/Cta";
import Contact from "../Site/Components/Contact";
import Footer from "../Layouts/Site/Footer";
import AOS from "aos";
import "aos/dist/aos.css";

gsap.registerPlugin(ScrollTrigger);

// ─── DARK MODE HOOK ───────────────────────────────────────────────────────────
function useDarkMode() {
    const [dark, setDark] = useState(() => {
        if (typeof window === "undefined") return false;
        const stored = localStorage.getItem("theme");
        if (stored) return stored === "dark";
        return window.matchMedia("(prefers-color-scheme: dark)").matches;
    });

    useEffect(() => {
        const root = document.documentElement;
        if (dark) {
            root.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            root.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    }, [dark]);

    return [dark, setDark];
}

export default function Home() {
    const [dark, setDark] = useDarkMode();

    useEffect(() => {
        AOS.init({
            duration: 700,
            easing: "ease-out-cubic",
            once: true,
            offset: 60,
        });

        import("gsap/ScrollToPlugin").then(({ ScrollToPlugin }) => {
            gsap.registerPlugin(ScrollToPlugin);
        });

        const link = document.createElement("link");
        link.href =
            "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&display=swap";
        link.rel = "stylesheet";
        document.head.appendChild(link);
    }, []);

    return (
        <>
            <Head title="Home — MicroFinance" />
            <div className="overflow-x-hidden">
                <Navbar dark={dark} setDark={setDark} />
                <Hero />
                <Services />
                <Stats />
                <HowItWorks />
                <About />
                <CTA />
                <Contact />
                <Footer />
            </div>
        </>
    );
}
