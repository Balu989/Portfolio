import React from "react";
import { Download, GraduationCap, Briefcase, Award } from "lucide-react";
import resumePDF from "../assets/resume.pdf";

// Animated luxury blobs (ensure CSS animate-blob* keyframes are in your global stylesheet)
function AnimatedBlobs() {
  return (
    <div aria-hidden className="absolute inset-0 select-none pointer-events-none z-0">
      <div className="absolute -top-24 -left-32 w-[350px] h-[350px] rounded-full bg-gradient-to-br from-cyan-400 via-blue-300 to-violet-200 opacity-25 blur-[110px] animate-blob-slow" />
      <div className="absolute bottom-[-84px] right-[-120px] w-[260px] h-[270px] rounded-full bg-gradient-to-tr from-yellow-200 via-pink-100 to-purple-100 opacity-15 blur-[90px] animate-blob-med" />
    </div>
  );
}

// Animated download button
function LuxuryButton({ children, ...props }) {
  return (
    <a
      {...props}
      className="relative inline-flex items-center gap-2 px-8 py-3 rounded-full font-semibold text-lg bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 text-black shadow-xl focus:outline-none hover:scale-105 transition-transform duration-200 group ring-2 ring-yellow-300"
    >
      <span className="absolute inset-0 opacity-0 group-hover:opacity-10 bg-white/70 rounded-full blur-sm pointer-events-none transition-all duration-300" />
      <Download className="w-5 h-5 mr-2" />
      <span className="z-10">{children}</span>
    </a>
  );
}

// Timeline card now with animated icon disc
function TimelineCard({ color, icon, title, children }) {
  return (
    <div className="relative pl-16 py-3">
      {/* Vertical Accent Bar */}
      <span className={`absolute left-5 top-8 h-10 w-1 rounded-full ${color} shadow-md`} aria-hidden />
      {/* Floating Icon Bubble */}
      <span
        className={`absolute left-0 top-6 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center ring-4 ${color.replace("bg-", "ring-")}/30 z-10`}
        aria-hidden
      >
        {icon}
      </span>
      <div className="relative bg-white/90 dark:bg-slate-900/70 rounded-2xl px-6 py-5 shadow-lg border border-gray-100 dark:border-slate-800/40 backdrop-blur-lg group hover:scale-[1.02] transition-transform duration-300">
        <h3 className={`text-xl md:text-2xl font-bold mb-2 ${
          color.includes("cyan") ? "text-cyan-600 dark:text-cyan-400"
          : color.includes("green") ? "text-green-600 dark:text-green-400"
          : "text-purple-600 dark:text-purple-400"
        }`}>{title}</h3>
        <div className="text-gray-800 dark:text-gray-100 text-base">{children}</div>
      </div>
    </div>
  );
}

export default function Resume() {
  return (
    <div className="relative min-h-screen px-4 pb-16 pt-8 bg-gray-50 dark:bg-[#0f0f0f] text-gray-900 dark:text-white transition-colors duration-300 flex flex-col items-center">
      <AnimatedBlobs />
      <section className="w-full max-w-3xl mx-auto z-10 relative">
        {/* Heading and Download */}
        <header className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-5 bg-clip-text text-transparent bg-gradient-to-r mt-20 from-yellow-400 via-yellow-200 to-yellow-500 drop-shadow-lg select-none">
            Résumé
          </h2>
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto mb-6">
            Here’s a quick overview of my educational background, work experience, and certifications.<br />
            <span className="inline-block mt-1 text-base text-gray-500 dark:text-gray-400">You can also download my resume below.</span>
          </p>
          <LuxuryButton href={resumePDF} download>
            Download Resume
          </LuxuryButton>
        </header>
        {/* Timeline Section with Icons */}
        <div className="space-y-10">
          <TimelineCard
            color="bg-cyan-400"
            icon={<GraduationCap className="w-6 h-6 text-cyan-500" />}
            title="Education"
          >
            <h4 className="text-lg font-medium">B.Tech in Computer Science</h4>
            <p className="text-gray-600 dark:text-gray-300">Mohan Babu University &#8226; 2022 - 2026</p>
            <p className="text-gray-800 dark:text-gray-200 mt-1">
              CGPA: <span className="font-semibold text-cyan-600 dark:text-cyan-400">9.5 / 10</span>
            </p>
          </TimelineCard>

          <TimelineCard
  color="bg-green-400"
  icon={<Briefcase className="w-6 h-6 text-green-500" />}
  title="Experience"
>
  <h4 className="text-lg font-medium">Python Full Stack & ML Intern</h4>
  <p className="text-gray-600 dark:text-gray-300">
    Hubexus Solutions Pvt. Ltd. &#8226; Jun 2025 – Present<br />
  </p>
  <ul className="list-disc list-inside text-gray-800 dark:text-gray-200 space-y-1 mt-3">
    <li>
      Developed end-to-end web applications using <b>Python</b>, <b>Flask</b>, and modern front-end technologies.
    </li>
    <li>
      Built and evaluated machine learning models with <b>Scikit-learn</b> and <b>Pandas</b> on real-world datasets.
    </li>
    <li>
      Deployed ML models with <b>Flask</b> and <b>Streamlit</b>, gaining exposure to essential MLOps workflows.
    </li>
    <li>
      Built dynamic user interfaces with <b>React.js</b> and <b>Tailwind CSS</b>; improved web performance and accessibility.
    </li>
  </ul>
</TimelineCard>


          <TimelineCard
  color="bg-purple-400"
  icon={<Award className="w-6 h-6 text-purple-500" />}
  title="Certifications"
>
  <ul className="list-inside list-disc text-base text-gray-800 dark:text-gray-200 space-y-1">
    <li>Microsoft Certified: Azure Fundamentals – Microsoft</li>
    <li>Java Full Stack Developer Virtual Internship – AICTE-Eduskills (Oct–Dec 2024)</li>
    <li>Completed Deloitte Australia Technology Job Simulation on Forage (June 2025)</li>
  </ul>
   </TimelineCard>

        </div>
      </section>
    </div>
  );
}
