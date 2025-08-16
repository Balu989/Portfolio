import React from 'react';
import { motion } from 'framer-motion';
import Typewriter from 'typewriter-effect';
import profile from '../assets/profile.jpeg';

const TypewriterHero = () => {
  return (
    <section className="w-full min-h-[90vh] flex flex-col-reverse md:flex-row items-center justify-center px-6 md:px-20 pt-10 gap-12">
      <motion.div
        className="text-center md:text-left"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl md:text-6xl font-extrabold text-primary mb-4">
          Hi, I'm <span className="text-accent">Balasubramanyam</span>
        </h1>
        <div className="text-xl md:text-2xl font-medium text-muted">
          <Typewriter
            options={{
              strings: [
                'Full-Stack Web Developer',
                'Open Source Contributor',
                'Technology Enthusiast',
                'Machine Learning Practitioner',
                'Deep Learning Researcher'
              ],
              autoStart: true,
              loop: true,
              delay: 50,
            }}
          />
        </div>
      </motion.div>

      <motion.div
        className="rounded-full shadow-xl overflow-hidden w-48 h-48 md:w-64 md:h-64"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <img
          src={profile}
          alt="Profile"
          className="w-full h-full object-cover"
        />
      </motion.div>
    </section>
  );
};

export default TypewriterHero;
