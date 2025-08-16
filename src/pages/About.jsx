import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import profile from '../assets/profile.jpeg';

// Responsive, animated luxury blobs for background effect
function AnimatedBlobs({ theme }) {
  return (
    <div aria-hidden className="absolute inset-0 pointer-events-none select-none z-0">
      <div
        className={`absolute top-[-90px] left-[-120px] w-[320px] h-[320px] sm:w-[400px] sm:h-[400px] rounded-full
          ${theme === 'dark'
            ? 'bg-gradient-to-tr from-fuchsia-500 via-cyan-500 to-violet-500'
            : 'bg-gradient-to-br from-cyan-300 via-blue-200 to-violet-100'}
          opacity-15 blur-[110px] animate-blob-slow
        `}
      />
      <div
        className={`absolute bottom-[-80px] right-[-100px] w-[230px] h-[230px] sm:w-[320px] sm:h-[320px] rounded-full
          ${theme === 'dark'
            ? 'bg-gradient-to-l from-pink-500 via-yellow-400 to-lime-400'
            : 'bg-gradient-to-tr from-yellow-200 via-pink-100 to-lime-100'}
          opacity-10 blur-[90px] animate-blob-med
        `}
      />
    </div>
  );
}

// Profile with luxury effects and improved accessibility
function LuxuryProfile({ src }) {
  return (
    <div className="flex justify-center items-center w-full">
      <div
        className="group relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 bg-gradient-to-br from-white/60 via-slate-100/15 to-slate-200/10
          ring-2 ring-yellow-300/10
          w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64
          flex items-center transition-transform duration-500
          hover:scale-105 focus-within:scale-105"
        tabIndex={0}
        style={{ animation: 'floaty 3.2s ease-in-out infinite alternate' }}
      >
        <img
          src={src}
          alt="Profile"
          className="object-cover w-full h-full"
          draggable={false}
        />
        <span className="absolute inset-0 rounded-2xl pointer-events-none block opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity duration-400 ring-4 ring-yellow-200/60" />
      </div>
    </div>
  );
}

function SocialButton({ href, icon: Icon, label, color }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="
        inline-flex items-center justify-center rounded-full p-3 m-1
        bg-white/70 dark:bg-slate-800/60 shadow-md
        transition-all duration-200
        hover:scale-110 hover:shadow-xl
        active:scale-95
      "
      style={{
        boxShadow: `0 2px 12px 0 ${color}30`,
      }}
    >
      <Icon className="w-6 h-6" style={{ color }} />
    </a>
  );
}

export default function About() {
  // Replace with your theme or theme provider logic if needed
  const theme = 'light';

  return (
    <section
      className="
        relative min-h-screen w-full max-w-full px-4 sm:px-8 md:px-14 lg:px-44 py-12 md:py-16
        bg-gradient-to-br from-white via-slate-100 to-white dark:from-[#16161a] dark:via-[#1a1b29] dark:to-[#191622]
        overflow-hidden flex flex-col items-center"
      style={{ fontFamily: 'Inter, ui-sans-serif, system-ui' }}
    >
      <AnimatedBlobs theme={theme} />

      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-center mt-10 mb-10 sm:mb-14 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-cyan-300 to-violet-400 select-none drop-shadow-lg">
        About Me
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-20 relative z-10 w-full max-w-5xl">
        <div className="flex flex-col justify-center items-center md:items-start text-center md:text-left space-y-6">
          <p className="text-lg md:text-2xl leading-normal text-gray-800 dark:text-white">
            I’m a passionate <span className="text-cyan-600 dark:text-cyan-400 font-semibold">Full Stack Developer</span> and <span className="text-yellow-600 dark:text-yellow-400 font-semibold">Machine Learning enthusiast</span> who loves building impactful software.
          </p>
          <p className="text-base md:text-lg text-gray-600 dark:text-gray-300">
            I specialize in crafting modern, responsive web applications using <b>React</b>, <b>Tailwind CSS</b>, and <b>Spring Boot</b>. I’m committed to open-source collaboration and continuous learning.
          </p>
        </div>
        <LuxuryProfile src={profile} />
      </div>

      {/* Premium Social Links */}
      <div className="mt-8 flex gap-3 z-10">
        <SocialButton
          href="https://github.com/Balu989/"
          icon={Github}
          label="GitHub"
          color="#181717"
        />
        <SocialButton
          href="linkedin.com/in/balasubramanyam-tharani-2bb552342"
          icon={Linkedin}
          label="LinkedIn"
          color="#0077b5"
        />
        <SocialButton
          href="mailto:balasubramanyamtharani@gmail.com"
          icon={Mail}
          label="Gmail"
          color="#d93025"
        />
      </div>
    </section>
  );
}
