import Navbar from "../components/Navbar";
import { motion } from "framer-motion";

function About() {
  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* About Section */}
      <section className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 py-20 px-6">
        {/* Heading Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            About <span className="text-indigo-600">Hexarise</span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            Hexarise is a modern technology company focused on building scalable,
            secure, and high-performance digital solutions. We help startups and
            enterprises transform ideas into powerful products.
          </p>
        </motion.div>

        {/* Story Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="max-w-6xl mx-auto mt-20 grid md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h2 className="text-3xl font-semibold text-gray-800">
              Our Story
            </h2>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Hexarise was founded with a simple belief — technology should
              empower businesses, not complicate them. Our team combines deep
              technical expertise with real-world problem solving to deliver
              solutions that truly matter.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              From web applications to enterprise platforms, we design systems
              that scale, perform, and evolve with your business.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow">

            <h3 className="text-xl font-semibold text-indigo-600">
              Why Choose Hexarise?
            </h3>
            <ul className="mt-4 space-y-3 text-gray-600">
              <li>✔ Modern & scalable architecture</li>
              <li>✔ Clean, maintainable code</li>
              <li>✔ Security-first approach</li>
              <li>✔ Business-driven solutions</li>
            </ul>
          </div>
        </motion.div>

        {/* Mission, Vision, Values */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto mt-24 grid md:grid-cols-3 gap-8"
        >
          {/* Mission */}
          <div className="bg-white p-8 rounded-2xl shadow hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-indigo-600 mb-3">
              🚀 Mission
            </h3>
            <p className="text-gray-600">
              To empower businesses with reliable, scalable, and innovative
              technology solutions.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-white p-8 rounded-2xl shadow hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-indigo-600 mb-3">
              🌍 Vision
            </h3>
            <p className="text-gray-600">
              To become a globally trusted technology partner driving digital
              transformation.
            </p>
          </div>

          {/* Values */}
          <div className="bg-white p-8 rounded-2xl shadow hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-indigo-600 mb-3">
              💡 Values
            </h3>
            <p className="text-gray-600">
              Innovation, integrity, transparency, and excellence in everything
              we build.
            </p>
          </div>
        </motion.div>
      </section>
    </>
  );
}

export default About;
