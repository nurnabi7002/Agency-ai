
import { motion } from "motion/react";
import data from "../assets/data/data";

const Team = () => {

    const { team } = data;

    return (
        <section className="container">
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
                        Meet our team
                    </h2>

                    <p className="text-bland text-sm md:text-base max-w-[550px]">
                        Meet the talented people behind our creative ideas
                        and successful digital experiences.
                    </p>
                </motion.div>

                {/* Team Members */}
                <div className="flex justify-center items-center flex-wrap gap-[30px] w-full">

                    {team.map((member, index) => (
                        <motion.div
                            key={member.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.6,
                                delay: (index % 4) * 0.12,
                                ease: "easeOut"
                            }}
                            className="flex justify-center items-center text-center gap-4 group pl-6 pr-9 pt-4 pb-4 bg-white rounded-xl"
                        >
                            {/* Member Image */}
                                <img
                                    src={member.logo}
                                    alt={member.alt}
                                    loading="lazy"
                                    decoding="async"
                                    className="size-10"
                                />

                            {/* Member Details */}
                            <div className="flex flex-col justify-start items-start gap-1">
                                <h3 className="text-heading  ">
                                    {member.name}
                                </h3>

                                <p className="text-bland text-xs md:text-sm">
                                    {member.info}
                                </p>
                            </div>
                        </motion.div>
                    ))}

                </div>

            </div>
        </section>
    );
};

export default Team;
