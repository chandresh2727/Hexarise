import Navbar from "../components/Navbar";
import { FaCode, FaCloud, FaCogs, FaShieldAlt } from "react-icons/fa";
import { motion } from "framer-motion";

function Services() {
    const services = [
        {
            icon: <FaCode size={40} />,
            title: "Web Application Development",
            desc: "Modern, scalable web applications using React and enterprise-grade backend systems."
        },
        {
            icon: <FaCogs size={40} />,
            title: "Backend Microservices",
            desc: "High-performance microservices using Spring Boot, REST APIs, and Kafka."
        },
        {
            icon: <FaCloud size={40} />,
            title: "Cloud & DevOps",
            desc: "AWS-based cloud solutions with CI/CD, Docker, and Kubernetes."
        },
        {
            icon: <FaShieldAlt size={40} />,
            title: "Security & Performance",
            desc: "Secure APIs, authentication, authorization, and performance optimization."
        }
    ];

    return (
        <>
            <Navbar />

            <section className="px-10 py-20 bg-gray-100">
                <h1 className="text-4xl font-bold text-center mb-10">Our Services</h1>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm hover:shadow-lg transition"
                        >
                            <div className="text-indigo-600 mb-4 flex justify-center">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-semibold mb-2 text-gray-800">
                                {service.title}
                            </h3>
                            <p className="text-gray-500 text-sm">
                                {service.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </section>
        </>
    );
}

export default Services;
