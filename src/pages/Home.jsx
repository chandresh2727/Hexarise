import Navbar from "../components/Navbar";

function Home() {
  return (
    <>
      <Navbar />

      <section className="min-h-screen flex flex-col justify-center items-center text-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white px-6">
        <h1 className="text-5xl font-extrabold mb-6">
          Building the Future with{" "}
          <span className="text-cyan-400">Hex</span>
          <span className="text-indigo-500">arise</span>
        </h1>

        <p className="text-lg text-gray-300 max-w-2xl">
          We deliver scalable, secure, and high-performance digital solutions
          that help businesses rise in a competitive world.
        </p>

        <button className="mt-8 px-8 py-3 rounded-lg bg-cyan-500 text-gray-900 font-semibold hover:bg-cyan-400 transition">
          Get Started
        </button>
      </section>
    </>
  );
}

export default Home;
