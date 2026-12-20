
// import { motion } from "motion/react";
// import data from "../assets/data/data";

// const Services = () => {

//     const { services } = data;

//     return (
//         <section id="Services" className="container">
//             <div className="flex flex-col items-center py-16 md:py-20 lg:py-24 gap-12">

//                 {/* Section Heading */}
//                 <motion.div
//                     initial={{ opacity: 0, y: 30 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true, amount: 0.3 }}
//                     transition={{ duration: 0.6, ease: "easeOut" }}
//                     className="flex flex-col items-center text-center gap-4"
//                 >
//                     <h2 className="text-heading font-bold text-3xl md:text-4xl">
//                         How can we help?
//                     </h2>

//                     <p className="text-bland text-sm md:text-base max-w-[550px]">
//                         We provide everything you need to grow your business
//                         and make your ideas stand out.
//                     </p>
//                 </motion.div>

//                 {/* Service Cards */}
//                 <div className="flex justify-center items-center flex-wrap gap-7 w-full">

//                     {services.map((service, index) => (
//                         {service.border && (<> <motion.div
//                             key={service.id}
//                             initial={{ opacity: 0, y: 40 }}
//                             whileInView={{ opacity: 1, y: 0 }}
//                             viewport={{ once: true, amount: 0.2 }}
//                             transition={{
//                                 duration: 0.6,
//                                 delay: index * 0.12,
//                                 ease: "easeOut"
//                             }}
//                             className="flex items-center gap-9 p-6 md:p-10 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
//                         >
//                             {/* Service Icon */}
//                             <div className="flex justify-center items-center w-14 h-14 bg-primary/10 rounded-[50%]">
//                                 <img
//                                     src={service.logo}
//                                     alt={service.alt}
//                                     loading="lazy"
//                                     decoding="async"
//                                     className="w-10 h-10 object-contain bg-white p-2 rounded-[50%]"
//                                 />
//                             </div>

//                             {/* Service Details */}
//                             <div className="flex flex-col gap-3">
//                                 <h3 className="text-heading font-bold text-xl">
//                                     {service.heading}
//                                 </h3>

//                                 <p className="text-bland text-sm leading-6 max-w-[250px]">
//                                     {service.info}
//                                 </p>
//                             </div>
//                         </motion.div>)</>: <> <motion.div
//                             key={service.id}
//                             initial={{ opacity: 0, y: 40 }}
//                             whileInView={{ opacity: 1, y: 0 }}
//                             viewport={{ once: true, amount: 0.2 }}
//                             transition={{
//                                 duration: 0.6,
//                                 delay: index * 0.12,
//                                 ease: "easeOut"
//                             }}
//                             className="flex items-center gap-9 p-6 md:p-10 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
//                         >
//                             {/* Service Icon */}
//                             <div className="flex justify-center items-center w-14 h-14 bg-primary/10 rounded-[50%]">
//                                 <img
//                                     src={service.logo}
//                                     alt={service.alt}
//                                     loading="lazy"
//                                     decoding="async"
//                                     className="w-10 h-10 object-contain bg-white p-2 rounded-[50%]"
//                                 />
//                             </div>

//                             {/* Service Details */}
//                             <div className="flex flex-col gap-3">
//                                 <h3 className="text-heading font-bold text-xl">
//                                     {service.heading}
//                                 </h3>

//                                 <p className="text-bland text-sm leading-6 max-w-[250px]">
//                                     {service.info}
//                                 </p>
//                             </div>
//                         </motion.div>} </>
//                     ))}

//                 </div>

//             </div>
//         </section>
//     );
// };

// export default Services;
import { motion } from "motion/react";
import data from "../assets/data/data";

const Services = () => {
    const { services } = data;

    return (
        <section id="Services" className="container">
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
                        How can we help?
                    </h2>

                    <p className="text-bland text-sm md:text-base max-w-[550px]">
                        We provide everything you need to grow your business
                        and make your ideas stand out.
                    </p>
                </motion.div>

                {/* Service Cards */}
                <div className="flex justify-center items-center flex-wrap gap-7 w-full">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.6,
                                delay: index * 0.12,
                                ease: "easeOut"
                            }}

                            className={`flex items-center gap-9 p-6 md:p-10 rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ${service.border
                                    ? "border border-transparent [background:linear-gradient(#ffffff,#ffffff)_padding-box,linear-gradient(90deg,#FB21FF_0%,#4264FF_100%)_border-box]"
                                    : "bg-white"
                                }`}

                        >
                            {/* Service Icon */}
                            <div className="flex justify-center items-center w-14 h-14 bg-primary/10 rounded-full">
                                <img
                                    src={service.logo}
                                    alt={service.alt}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-10 h-10 object-contain bg-white p-2 rounded-full"
                                />
                            </div>

                            {/* Service Details */}
                            <div className="flex flex-col gap-3">
                                <h3 className="text-heading font-semibold text-xl">
                                    {service.heading}
                                </h3>

                                <p className="text-bland text-sm leading-6 max-w-[250px]">
                                    {service.info}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Services;
