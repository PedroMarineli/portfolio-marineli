import Intro from './Intro';
import Header from './Header';
import Hero from './Hero';
import Projects from './Projects';
import Work from './Work';
import AboutMe from './AboutMe';
import Footer from './Footer';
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
        <Intro />
        <Header />
        <Hero />
        <Projects />
        <Work />
        <AboutMe />
        <Footer />
        </>
    );
};

export default App;