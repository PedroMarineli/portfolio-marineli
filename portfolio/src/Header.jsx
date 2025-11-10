    import { useGSAP } from "@gsap/react";
    import { isValidElement, useRef } from "react";
    import { gsap } from "gsap"; // Import gsap

    const Header = () => {
        const header = useRef(null);
        useGSAP(() => {
            gsap.to(header.current, {
                padding: 25, 
                scrollTrigger: {
                    trigger: header.current, 
                    pin: true,
                    pinSpacing: false,
                    start: 'top top',
                    end: "max",
                    toggleActions: "play none none reverse",
                    onLeave: () => {
                        gsap.to(header.current, { autoAlpha: 0, duration: 0.3, ease: 'power1.in', padding: 25 });
                    },
                    onEnterBack: () => {
                        gsap.to(header.current, { autoAlpha: 1, duration: 0.3, ease: 'power1.out', padding: 25});
                    }
                },
                ease: 'sine.inOut',
            });

            gsap.to(".navbar", {
                borderRadius: 20, 
                scrollTrigger: {
                    trigger: header.current, 
                    start: 'top top',
                    end: "max",
                    toggleActions: "play none none reverse",
                    onLeave: () => {
                        gsap.to(header.children, { autoAlpha: 0, duration: 0.3, ease: 'power1.in', borderRadius: 20});
                    },
                    onEnterBack: () => {
                        gsap.to(header.children, { autoAlpha: 1, duration: 0.3, ease: 'power1.out', borderRadius: 20});
                    }
                },
                ease: 'sine.inOut',
            });
        }, { scope: header });

        return (
            <div ref={header} className="z-50 ">
                <div className="navbar top-0 bg-base-300 shadow-sm px-8 h-30">
                    <div className="navbar-start">
                        <div className="dropdown">
                            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                            </div>
                            <ul
                                tabIndex={0}
                                className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 p-2 shadow">
                                <li><a>Home</a></li>
                                <li><a>Projects</a></li>
                                <li><a>Work</a></li>
                                <li><a>About me</a></li>
                            </ul>
                        </div>
                        <a className="text-3xl font-cal-sans">marineli.tech</a>
                    </div>

                    <div className="navbar-center hidden lg:flex">
                        <ul className="menu menu-horizontal px-1 gap-6 text-lg">
                            <li><a>Home</a></li>
                            <li><a>Projects</a></li>
                            <li><a>Work</a></li>
                            <li><a>About me</a></li>
                        </ul>
                    </div>

                    <div className="navbar-end"></div>
                </div>
            </div>
            
        );
    };

    export default Header;  