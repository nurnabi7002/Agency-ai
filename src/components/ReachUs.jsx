
import { useState } from "react";
import { motion } from "motion/react";

const ReachUs = () => {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const [status, setStatus] = useState("");
    const [feedback, setFeedback] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setStatus("loading");
        setFeedback("");

        try {
            const response = await fetch(import.meta.env.VITE_API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    title: formData.subject,
                    body: JSON.stringify({
                        name: formData.name,
                        email: formData.email,
                        subject: formData.subject,
                        message: formData.message,
                    }),
                    userId: 1,
                }),
            });

            if (!response.ok) {
                throw new Error("Failed to send your message.");
            }

            const result = await response.json();

            console.log("Contact Form Response:", result);

            setStatus("success");
            setFeedback("Your message has been submitted successfully!");

            setFormData({
                name: "",
                email: "",
                subject: "",
                message: "",
            });

        } catch (error) {
            console.error("Contact Form Error:", error);

            setStatus("error");
            setFeedback("Something went wrong. Please try again.");
        }
    };

    return (
        <section id="ReachUs" className="container">

            <div className="py-16 md:py-20 lg:py-24">

                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col items-center text-center gap-4 mb-12"
                >
                    <h2 className="text-primary font-bold text-3xl md:text-4xl">
                        Let's talk
                    </h2>

                    <p className="text-bland text-sm md:text-base max-w-[550px]">
                        Have a project in mind or want to work together?
                        We'd love to hear from you.
                    </p>
                </motion.div>

                {/* Contact Form */}
                <motion.form
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="max-w-[750px] mx-auto bg-white rounded-2xl p-6 md:p-10 shadow-sm flex flex-col gap-6"
                >

                    {/* Name & Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                        <div className="flex flex-col gap-2">
                            <label
                                htmlFor="contact-name"
                                className="text-heading text-sm font-semibold"
                            >
                                Your Name
                            </label>

                            <input
                                id="contact-name"
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your name"
                                autoComplete="name"
                                required
                                disabled={status === "loading"}
                                className="w-full h-12 px-4 rounded-lg border border-gray-200 text-sm outline-none focus:border-primary transition-colors duration-300 disabled:opacity-60"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label
                                htmlFor="contact-email"
                                className="text-heading text-sm font-semibold"
                            >
                                Email Address
                            </label>

                            <input
                                id="contact-email"
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                autoComplete="email"
                                required
                                disabled={status === "loading"}
                                className="w-full h-12 px-4 rounded-lg border border-gray-200 text-sm outline-none focus:border-primary transition-colors duration-300 disabled:opacity-60"
                            />
                        </div>

                    </div>

                    {/* Subject */}
                    <div className="flex flex-col gap-2">
                        <label
                            htmlFor="contact-subject"
                            className="text-heading text-sm font-semibold"
                        >
                            Subject
                        </label>

                        <input
                            id="contact-subject"
                            type="text"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            placeholder="What is this about?"
                            required
                            disabled={status === "loading"}
                            className="w-full h-12 px-4 rounded-lg border border-gray-200 text-sm outline-none focus:border-primary transition-colors duration-300 disabled:opacity-60"
                        />
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-2">
                        <label
                            htmlFor="contact-message"
                            className="text-heading text-sm font-semibold"
                        >
                            Your Message
                        </label>

                        <textarea
                            id="contact-message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Write your message here..."
                            rows={6}
                            required
                            disabled={status === "loading"}
                            className="w-full p-4 rounded-lg border border-gray-200 text-sm outline-none focus:border-primary transition-colors duration-300 resize-none disabled:opacity-60"
                        />
                    </div>

                    {/* Feedback */}
                    {feedback && (
                        <p
                            role="status"
                            aria-live="polite"
                            className={`text-sm ${
                                status === "success"
                                    ? "text-green-600"
                                    : "text-red-500"
                            }`}
                        >
                            {feedback}
                        </p>
                    )}

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={status === "loading"}
                        className="w-full sm:w-fit px-8 h-12 rounded-full bg-primary text-white text-sm font-semibold hover:bg-[#4035D0] hover:-translate-y-1 hover:shadow-lg transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
                    >
                        {status === "loading" ? "Sending..." : "Send Message"}
                    </button>

                </motion.form>

            </div>

        </section>
    );
};

export default ReachUs;
