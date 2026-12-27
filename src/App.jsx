import Intro from './Intro';
import Header from './Header';
import ProgressBar from './ProgressBar';
import Hero from './Hero';
import Projects from './Projects';
import Work from './Work';
import AboutMe from './AboutMe';
import Footer from './Footer';
import TargetCursor from './TargetCursor';
import { useLanguage } from './context/LanguageContext';
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { TextPlugin } from "gsap/TextPlugin";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";

gsap.registerPlugin(useGSAP, Flip, ScrollTrigger, ScrollToPlugin, TextPlugin, ScrambleTextPlugin); 

const App = () => {
    const { t } = useLanguage();

    return (
        <div className="bg-[#08090b] fine-grid-overlay min-h-screen text-slate-100 selection:bg-[#d2ff00] selection:text-[#08090b] relative">  
            <a
                href="#home"
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10000] focus:bg-[#d2ff00] focus:text-[#08090b] focus:px-4 focus:py-2.5 focus:rounded-lg focus:font-mono focus:text-xs focus:font-bold focus:shadow-lg"
            >
                {t.a11y.skipToContent}
            </a>
            <ProgressBar />
            <Intro />
            <Header />
            <main>
                <Hero />
                <Projects />
                <Work />
                <AboutMe />
            </main>
            <Footer />
            <TargetCursor 
                targetSelector=".cursor-target"
                hideDefaultCursor={true}
                parallaxStrength={0.2}
            />
        </div>
    );
};

export default App;
