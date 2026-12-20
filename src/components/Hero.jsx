
import { motion } from "motion/react";
import data from "../assets/data/data";

const Hero = () => {

    const { hero } = data;

    return (
        <section className="container bg-white">
            <div className="flex flex-col justify-center items-center text-center pt-12 md:pt-[70px] pb-12 gap-8">

                {/* Trusted Users */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex justify-center items-center gap-3"
                >
                    <img
                        src={hero.hero_top.img}
                        alt={hero.hero_top.alt}
                        className="w-auto h-9 object-contain"
                    />

                    <p className="text-[12px] md:text-[14px] text-heading font-medium">
                        {hero.hero_top.msg}
                    </p>
                </motion.div>

                {/* Hero Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="flex flex-col justify-center items-center gap-5 max-w-[750px]"
                >
                    <h1 className="text-heading font-semibold text-[36px] sm:text-[44px] md:text-[56px] leading-[1.15] tracking-tight">
                        Turning imagination into <span className="hero-text-gradient">digital</span> impact.
                    </h1>

                    <p className="text-bland text-[14px] md:text-[16px] leading-7 max-w-[550px]">
                        {hero.info}
                    </p>
                </motion.div>

                {/* Hero Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                        duration: 0.8,
                        delay: 0.4,
                        ease: "easeOut"
                    }}
                    className="w-full max-w-[950px] mt-2"
                >
                    <img
                        src={hero.banner}
                        alt={hero.banner_alt}
                        fetchPriority="high"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto object-contain rounded-2xl hover:-translate-y-1 hover:shadow-xl transition-all duration-500"
                    />
                </motion.div>

            </div>
        </section>
    );
};

export default Hero;
