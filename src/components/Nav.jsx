
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import data from "../assets/data/data";

const Nav = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const nav = data.nav;

    return (
        <header className="w-full bg-white sticky top-0 z-50">
            <nav className="container">
                <div className="flex justify-between items-center py-5">

                    {/* Logo */}
                    <a href="#" className="shrink-0">
                        <img
                            src={nav.logo_icon.href}
                            alt={nav.logo_icon.alt}
                            className="w-auto h-9 object-contain"
                        />
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-10">
                        {nav.links.map((link) => (
                            <a
                                key={link.id}
                                href={link.href}
                                className="text-[15px] font-medium text-bland hover:text-primary duration-300 hover:-translate-y-1 transition-all "
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>

                    {/* Right Side */}
                    <div className="hidden lg:flex items-center gap-6">

                        {/* Theme Icon */}
                        <button
                            type="button"
                            aria-label="Change theme"
                            className="hover:-translate-y-1 duration-300 transition-all"
                        >
                            <img
                                src={nav.theme_icon}
                                alt=""
                                className="w-6 h-6 object-contain"
                            />
                        </button>

                        {/* CTA */}
                        <a
                            href="#Contact"
                            className="flex items-center gap-3 bg-primary text-white px-6 py-3 rounded-full font-medium text-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                        >
                            Get started

                            <img
                                src={nav.arrow_icon}
                                alt=""
                                className="w-4 h-4 object-contain"
                            />
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={menuOpen}
                        className="lg:hidden flex flex-col gap-1.5 p-2 text-4xl"
                    >
                        =
                    </button>

                </div>

                {/* Mobile Navigation */}
                <AnimatePresence>
                    {menuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="lg:hidden overflow-hidden"
                        >
                            <div className="flex flex-col gap-5 py-6 border-t border-gray-100">

                                {nav.links.map((link) => (
                                    <a
                                        key={link.id}
                                        href={link.href}
                                        onClick={() => setMenuOpen(false)}
                                        className="text-[15px] font-medium text-heading hover:text-primary duration-300"
                                    >
                                        {link.label}
                                    </a>
                                ))}

                                <a
                                    href="#Contact"
                                    onClick={() => setMenuOpen(false)}
                                    className="flex items-center justify-center gap-3 bg-primary text-white px-6 py-3 rounded-full font-medium text-sm hover:shadow-lg duration-300"
                                >
                                    Get started

                                    <img
                                        src={nav.arrow_icon}
                                        alt=""
                                        className="w-4 h-4 object-contain"
                                    />
                                </a>

                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

            </nav>
        </header>
    );
};

export default Nav;
