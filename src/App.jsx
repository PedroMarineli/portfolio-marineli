import Intro from './Intro';
import Header from './Header';
import ProgressBar from './ProgressBar';
import Hero from './Hero';
import Projects from './Projects';
import Work from './Work';
import AboutMe from './AboutMe';
import Footer from './Footer';
import TargetCursor from './TargetCursor';
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { TextPlugin } from "gsap/TextPlugin";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";

gsap.registerPlugin(useGSAP,Flip,ScrollTrigger,ScrollSmoother,ScrollToPlugin,TextPlugin, ScrambleTextPlugin); 

const App = () => {
    return (
        <>  
        <ProgressBar />
        <Intro />
        <Header />
        <Hero />
        <Projects />
        <Work />
        <AboutMe />
        <Footer />
        <TargetCursor 
        spinDuration={2}
        hideDefaultCursor={true}
        parallaxOn={true}
        />
        </>
    );
};

export default App;