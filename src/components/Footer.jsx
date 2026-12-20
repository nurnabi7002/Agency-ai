
import { useState } from "react";
import { motion } from "motion/react";
import data from "../assets/data/data";

const Footer = () => {

    const { logo, links, social_links } = data;

    const [email, setEmail] = useState("");
    const [status, setStatus] = useState("");
    const [message, setMessage] = useState("");

    const handleSubscribe = async (e) => {
        e.preventDefault();

        if (!email.trim()) {
            setStatus("error");
            setMessage("Please enter your email address.");
            return;
        }

        setStatus("loading");
        setMessage("");

        try {
            const response = await fetch(import.meta.env.VITE_API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    userId: 1,
                    title: "Newsletter Subscription",
                    body: email,
                }),
            });

            if (!response.ok) {
                throw new Error("Something went wrong. Please try again.");
            }

            const result = await response.json();

            console.log("API Response:", result);

            setStatus("success");
            setMessage("Demo request submitted successfully!");
            setEmail("");

        } catch (error) {
            console.error("Subscription Error:", error);

            setStatus("error");
            setMessage("Failed to submit. Please try again later.");
        }
    };

    return (
        <footer className="bg-[#FBFCFF]">
            <div className="container">

                <div className="pt-16 pb-8">

                    {/* Main Footer */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-10">

                        {/* Left Side */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="flex flex-col items-start gap-6"
                        >

                            {/* Logo */}
                            <a href="#" aria-label="Agency home">
                                <img
                                    src={logo}
                                    alt="Agency.ai"
                                    className="w-auto h-9 object-contain"
                                    loading="lazy"
                                    decoding="async"
                                />
                            </a>

                            {/* Description */}
                            <p className="text-[#555D6B] text-sm leading-5 max-w-[430px]">
                                From strategy to execution, we craft digital
                                solutions that move your business forward.
                            </p>

                            {/* Navigation */}
                            <nav className="flex flex-wrap items-center gap-x-8 gap-y-3 mt-4">
                                {links.map((link) => (
                                    <a
                                        key={link.id}
                                        href={link.href}
                                        className="text-[#424B5A] text-sm font-medium hover:text-primary transition-colors duration-300"
                                    >
                                        {link.label}
                                    </a>
                                ))}
                            </nav>

                        </motion.div>

                        {/* Right Side - Newsletter */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="flex flex-col gap-3"
                        >

                            <h3 className="text-heading text-base md:text-lg font-semibold">
                                Subscribe to our newsletter
                            </h3>

                            <p className="text-[#666B75] text-sm leading-6">
                                The latest news, articles, and resources,
                                sent to your inbox weekly.
                            </p>

                            {/* Subscribe Form */}
                            <form
                                onSubmit={handleSubscribe}
                                className="flex flex-col sm:flex-row gap-3 mt-3 w-full"
                            >

                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email"
                                    aria-label="Enter your email"
                                    autoComplete="email"
                                    required
                                    disabled={status === "loading"}
                                    className="flex-1 min-w-0 h-11 p-4 sm:px-4 text-sm text-heading bg-white border border-[#ECEEF2] outline-none focus:border-primary transition-colors duration-300 disabled:opacity-60"
                                />

                                <button
                                    type="submit"
                                    disabled={status === "loading"}
                                    className="h-11 px-6 bg-primary text-white text-sm font-medium hover:bg-[#4035D0] hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
                                >
                                    {status === "loading" ? "Submitting..." : "Subscribe"}
                                </button>

                            </form>

                            {/* API Feedback */}
                            {message && (
                                <p
                                    role="status"
                                    aria-live="polite"
                                    className={`text-sm mt-1 ${
                                        status === "success"
                                            ? "text-green-600"
                                            : status === "error"
                                            ? "text-red-500"
                                            : "text-bland"
                                    }`}
                                >
                                    {message}
                                </p>
                            )}

                        </motion.div>

                    </div>

                    {/* Bottom Divider */}
                    <div className="border-t border-[#C9CDD5] mt-12 pt-5">

                        <div className="flex flex-col-reverse sm:flex-row justify-between items-center gap-5">

                            {/* Copyright */}
                            <p className="text-[#9297A1] text-sm text-center sm:text-left">
                                Copyright 2025 © agency.ai - All Right Reserved.
                            </p>

                            {/* Social Links */}
                            <div className="flex items-center gap-6">
                                {social_links.map((social) => (
                                    <a
                                        key={social.id}
                                        href={social.href}
                                        aria-label={social.alt}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group"
                                    >
                                        <img
                                            src={social.icon}
                                            alt=""
                                            loading="lazy"
                                            decoding="async"
                                            className="w-5 h-5 object-contain opacity-65 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-300"
                                        />
                                    </a>
                                ))}
                            </div>

                        </div>

                    </div>

                </div>

            </div>
        </footer>
    );
};

export default Footer;
