import Navbar from "../components/Navbar";
import { FaReact, FaJava, FaAws, FaDocker } from "react-icons/fa";
import { SiSpringboot, SiApachekafka } from "react-icons/si";
import { motion } from "framer-motion";

function Technologies() {
  const techs = [
    { icon: <FaReact size={50} />, name: "React" },
    { icon: <FaJava size={50} />, name: "Java" },
    { icon: <SiSpringboot size={50} />, name: "Spring Boot" },
    { icon: <SiApachekafka size={50} />, name: "Apache Kafka" },
    { icon: <FaAws size={50} />, name: "AWS" },
    { icon: <FaDocker size={50} />, name: "Docker" },
  ];

  return (
    <>
      <Navbar />

      <section className="px-10 py-16">
        <h1 className="text-4xl font-bold text-center mb-10">
          Technologies We Use
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center">
          {techs.map((tech, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.1 }}
              className="p-6 border rounded-xl shadow-sm"
            >
              <div className="text-blue-600 flex justify-center mb-2">
                {tech.icon}
              </div>
              <p className="font-semibold">{tech.name}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Technologies;
