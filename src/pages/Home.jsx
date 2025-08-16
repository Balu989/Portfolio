import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import TypewriterHero from "../components/TypewriterHero";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import About from './About';
import Skills from './Skills';

const Home = () => {
  const { scrollYProgress } = useScroll();
  const yShift = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  return (
    <main className="relative w-full bg-white dark:bg-black text-black dark:text-white overflow-hidden px-4 md:px-20">

      {/* Floating Gradient Blobs */}
      <motion.div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: "radial-gradient(circle at 30% 30%, #8e44ad, transparent 60%)",
          y: yShift,
          opacity: 0.4,
        }}
      />
      <motion.div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: "radial-gradient(circle at 70% 70%, #ff6ec4, transparent 60%)",
          y: yShift,
          opacity: 0.3,
        }}
      />

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center">
        <TypewriterHero />

        <motion.h1
          className="text-4xl md:text-6xl font-extrabold mt-0 leading-tight tracking-tight"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          I build{" "}
          <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-400 bg-clip-text text-transparent">
            beautiful & performant
          </span>{" "}
          web experiences.
        </motion.h1>

        <motion.p
          className="mt-6 text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          Passionate about building cutting-edge applications with elegant code and seamless user experiences.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap justify-center gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Link
            to="/projects"
            className="px-7 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-2xl shadow-xl transition-all duration-300 hover:scale-105"
          >
            View Projects
          </Link>
          <Link
            to="/contact"
            className="px-7 py-3  bg-purple-600 dark:border-white text-white hover:bg-white hover:text-black font-semibold rounded-2xl shadow-xl transition-all duration-300 hover:scale-105"
          >
            Let's Connect
          </Link>
        </motion.div>
      </section>

      {<About />} 

      {<Skills />}


      {/* Footer */}
      <Footer />
    </main>
  );
};

export default Home;
