
import { motion } from "motion/react";
import data from "../assets/data/data";

const Works = () => {

    const { projects } = data;

    return (
        <section id="Ourwork" className="container">
            <div className="flex flex-col items-center py-16 md:py-20 lg:py-24 gap-12">

                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="flex flex-col items-center text-center gap-4"
                >
                    <h2 className="text-heading font-semibold text-3xl md:text-4xl">
                        Our works
                    </h2>

                    <p className="text-bland text-sm md:text-base max-w-[550px]">
                        Explore some of our latest projects and see how we
                        turn creative ideas into impactful digital experiences.
                    </p>
                </motion.div>

                {/* Project Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">

                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.6,
                                delay: index * 0.15,
                                ease: "easeOut"
                            }}
                            className="group flex flex-col gap-5"
                        >
                            {/* Project Image */}
                            <div className="overflow-hidden rounded-2xl bg-gray-100">
                                <img
                                    src={project.logo}
                                    alt={project.alt}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-[240px] sm:h-[280px] object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>

                            {/* Project Details */}
                            <div className="flex flex-col gap-3">
                                <h3 className="text-heading font-bold text-xl md:text-2xl group-hover:text-primary transition-colors duration-300">
                                    {project.heading}
                                </h3>

                                <p className="text-bland text-sm leading-6 max-w-[250px]">
                                    {project.info}
                                </p>
                            </div>
                        </motion.div>
                    ))}

                </div>

            </div>
        </section>
    );
};

export default Works;
