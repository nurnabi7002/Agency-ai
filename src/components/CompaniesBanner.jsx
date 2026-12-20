
import { motion } from "motion/react";
import data from "../assets/data/data";

const CompaniesBanner = () => {

    const { companies } = data;

    return (
        <section className="container">
            <div className="py-12 md:py-16">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="flex flex-wrap justify-center items-center gap-x-10 gap-y-8 md:gap-x-16 lg:gap-x-20"
                >
                    {companies.map((company, index) => (
                        <motion.div
                            key={company.id}
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.1,
                                ease: "easeOut"
                            }}
                            className="flex justify-center items-center"
                        >
                            <img
                                src={company.href}
                                alt={company.alt}
                                loading="lazy"
                                decoding="async"
                                className="w-auto max-w-[120px] h-7 md:h-9 hover:-translate-y-1 transition-all duration-300"
                            />
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
};

export default CompaniesBanner;
