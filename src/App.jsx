import Intro from './Intro';
import Header from './Header';
import ProgressBar from './ProgressBar';
import Hero from './Hero';
import PenguinCanvas from './PenguinCanvas';
import Projects from './Projects';
import Work from './Work';
import AboutMe from './AboutMe';
import Footer from './Footer';
import TargetCursor from './TargetCursor';
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { TextPlugin } from "gsap/TextPlugin";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";

gsap.registerPlugin(useGSAP, Flip, ScrollTrigger, ScrollToPlugin, TextPlugin, ScrambleTextPlugin); 

const App = () => {
    return (
        <div className="bg-[#08090b] fine-grid-overlay min-h-screen text-slate-100 selection:bg-[#d2ff00] selection:text-[#08090b] relative">  
            <ProgressBar />
            <Intro />
            <Header />
            <PenguinCanvas />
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
