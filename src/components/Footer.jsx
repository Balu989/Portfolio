// src/components/Footer.jsx
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <motion.footer
      className="w-full backdrop-blur-lg bg-white/20 dark:bg-black/30 text-gray-800 dark:text-gray-200 px-6 py-10 mt-20 border-t border-gray-300 dark:border-gray-700"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 items-center text-center md:text-left">
        {/* Left Section */}
        <div className="text-sm font-light">
          <p>
            © {new Date().getFullYear()} <span className="font-semibold text-purple-500">Balasubramanyam</span>. All rights reserved.
          </p>
        </div>

        {/* Middle Section */}
        <div className="flex justify-center gap-8 text-sm font-medium">
          <Link to="/" className="hover:text-purple-500 transition duration-200">
            Home
          </Link>
          <Link to="/projects" className="hover:text-purple-500 transition duration-200">
            Projects
          </Link>
          <Link to="/contact" className="hover:text-purple-500 transition duration-200">
            Contact
          </Link>
        </div>

        {/* Right Section - Socials */}
        <div className="flex justify-center md:justify-end gap-5 text-xl">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-purple-500 transition duration-200"
          >
            <FaGithub />
          </a>
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-purple-500 transition duration-200"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://twitter.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-purple-500 transition duration-200"
          >
            <FaTwitter />
          </a>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
