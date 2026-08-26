import {useState, useEffect} from "react";
import {Menu, X} from 'lucide-react'
import Buttons from "@/components/Buttons.jsx";
import TransitionLink from "@/RouteTransition/TransitionLink.jsx";
import {navLinks} from "@/constants/index.js";

const MOBILE_BREAKPOINT = 768;

const Nav = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(
        typeof window !== "undefined" && window.innerWidth < MOBILE_BREAKPOINT
    );

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    return (
        <nav className="sticky top-0 z-[80] w-full border-slate-900/50">
            <div
                className="text-lg text-white text-center p-4 px-4 flex justify-between items-center relative z-[70] backdrop-blur-md border-b border-slate-900/5 shadow-sm">
                <div>
                    <TransitionLink to="/" className="align-middle">
                        <img src="/favicon-pulse-transparent.gif" alt="logo" className="w-8"/>
                    </TransitionLink>
                </div>

                {!isMenuOpen && !isMobile && (
                    <div className="flex gap-2 xl:gap-4 min-w-0">
                        <Buttons label="1" to="/concept-2" className="w-20! md:w-24! xl:w-30! text-xs!"/>
                        <Buttons label="2" to="/concept-1" className="w-20! md:w-24! xl:w-30! text-xs!"/>
                        <Buttons label="3" to="/book-now" className="w-20! md:w-24! xl:w-30! text-xs!"/>
                        <Buttons label="4" to="/thursday-pasta-party" className="w-20! md:w-24! xl:w-30! text-xs!"/>
                        <Buttons label="5" to="/upcoming" className="w-20! md:w-24! xl:w-30! text-xs!"/>
                        <Buttons label="6" to="/Info" className="w-20! md:w-24! xl:w-30! text-xs!"/>
                        <Buttons label="7" to="/Fridays-Live" className="w-20! md:w-24! xl:w-30! text-xs!"/>
                    </div>
                )}

                <div>
                    <button onClick={toggleMenu} className="focus:outline-none">
                        {isMenuOpen
                            ? <X className="text-bar-bambi-gold size-8"/>
                            : <Menu className="text-bar-bambi-gold size-8"/>}
                    </button>
                </div>
            </div>

            {isMenuOpen && (
                <div
                    className="fixed inset-0 bg-black/90 z-[60] flex flex-col items-center justify-start pt-24 space-y-4 text-white text-2xl font-unique transition-all duration-300 ease-in-out">
                    {navLinks.map((link, index) => (
                        <TransitionLink
                            key={link.to}
                            to={link.to}
                            onClick={toggleMenu}
                            className="hover:text-[#5E0D2C] transition-all hover:scale-109 uppercase opacity-0 animate-fly-in"
                            style={{animationDelay: `${index * 100}ms`}}
                        >
                            {link.label}
                        </TransitionLink>
                    ))}
                </div>
            )}
        </nav>
    )
}

export default Nav