import { Head } from "@inertiajs/react";
import SiteLayout from "../Layouts/Site/SiteLayout";
import Hero from "../Site/Components/Hero";
import Services from "../Site/Components/Services";
import Stats from "../Site/Components/Stats";
import HowItWorks from "../Site/Components/HowItWorks";
import About from "../Site/Components/About";
import CTA from "../Site/Components/Cta";
import Contact from "../Site/Components/Contact";

export default function Home() {
    return (
        <SiteLayout>
            <Head title="Home - MicroFinance" />
            <Hero />
            <Services />
            <Stats />
            <HowItWorks />
            <About />
            <CTA />
            <Contact />
        </SiteLayout>
    );
}
