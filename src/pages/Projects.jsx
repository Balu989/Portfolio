import React, { useState } from 'react';
// Remove framer-motion import

const allProjects = [
  {
    title: "Online Restaurant Ordering System",
    category: "Full Stack",
    description: "A food ordering app with JWT login, Stripe payments, and admin panel.",
    technologies: ["React", "Spring Boot", "MySQL", "JWT"],
    link: "https://balucraveit.vercel.app/",
    image: "/images/restaurant.png",
  },
  {
    title: "Campus Bridge LMS",
    category: "Full Stack",
    description: "An LMS with coding platform, AI assistant, group code rooms, and real-time attendance.",
    technologies: ["React", "Spring Boot", "MySQL", "OpenAI API"],
    link: "https://github.com/Balu989/campus-bridge",
    image: "/images/lms.png",
  },
  {
    title: "Face Recognition Attendance System",
    category: "AI/ML",
    description: "Face recognition-based attendance tracker using webcam and MTCNN.",
    technologies: ["Python", "Flask", "OpenCV", "MTCNN"],
    link: "https://github.com/Balu989/Face-Recognition-Attendence-System",
    image: "/images/face.png",
  },
  {
    title: "Diabetes Detection with ML",
    category: "AI/ML",
    description: "ML model using health data to predict diabetes with Streamlit frontend.",
    technologies: ["Python", "Pandas", "Scikit-learn"],
    link: "https://github.com/Balu989/Diabetes-diagnosis",
    image: "/images/diabetes.png",
  },
  {
    title: "Wheat Disease Detection",
    category: "AI/ML",
    description: "YOLOv8-based wheat leaf disease detector with attention modules.",
    technologies: ["YOLOv8", "PyTorch", "OpenCV"],
    link: "https://github.com/Balu989/Wheat-Disease-Detection",
    image: "/images/wheat.png",
  },
];

const categories = ["All", "Full Stack", "AI/ML"];

function AnimatedBlobs() {
  return (
    <div aria-hidden className="pointer-events-none select-none absolute inset-0 z-0">
      <div className="absolute -top-36 left-8 w-[340px] h-[260px] rounded-full
        bg-gradient-to-tr from-cyan-400 via-sky-200 to-emerald-200
        dark:from-green-400 dark:via-blue-600 dark:to-purple-600
        opacity-25 blur-[90px] animate-blob-slow"
      />
      <div className="absolute bottom-0 -right-32 w-[300px] h-[220px] rounded-full
        bg-gradient-to-tl from-fuchsia-400 via-purple-400 to-violet-300
        dark:from-purple-400 dark:via-violet-900 dark:to-blue-400
        opacity-20 blur-[70px] animate-blob-med"
      />
    </div>
  );
}

function LuxuryTab({ label, active, ...props }) {
  return (
    <button
      {...props}
      className={`
        px-5 py-2 rounded-full text-sm font-semibold border transition-all duration-200
        ${active
          ? 'bg-gradient-to-r from-cyan-400 via-emerald-400 to-purple-400 text-white shadow-lg border-transparent scale-105'
          : 'bg-white/80 dark:bg-[#21223a]/60 border-gray-300 dark:border-gray-800 text-gray-700 dark:text-gray-200 hover:bg-cyan-50 dark:hover:bg-cyan-900/10 hover:text-cyan-700'}
        relative overflow-hidden
      `}
      style={{
        letterSpacing: '0.02em',
        boxShadow: active ? '0 1.5px 24px 0 #5eead440' : '',
      }}
    >
      <span className={`absolute inset-0 rounded-full pointer-events-none
        ${active ? 'bg-white/20 blur-[2px]' : ''}`} />
      <span className="relative z-10">{label}</span>
    </button>
  );
}

// Luxury Project Grid Card (if you want to tweak, here’s a sample)
function GlassProjectCard({ project }) {
  return (
    <div className="
        bg-white/75 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl overflow-hidden shadow-xl border border-white/20 dark:border-slate-800/50 flex flex-col
        hover:scale-[1.035] hover:shadow-2xl transition-all duration-300 group
      "
      style={{
        boxShadow: '0 2px 26px 0 #38bdf840'
      }}
    >
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full aspect-video block overflow-hidden"
        tabIndex={-1}
      >
        <img src={project.image} alt={project.title} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300" loading="lazy" />
      </a>
      <div className="flex-1 flex flex-col p-5 gap-2">
        <h3 className="text-lg font-bold text-cyan-700 dark:text-cyan-300">{project.title}</h3>
        <p className="text-sm text-gray-700 dark:text-gray-300 mb-1">{project.description}</p>
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.technologies.map((tech) => (
            <span key={tech} className="px-2 py-0.5 bg-cyan-100/70 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 rounded-full text-xs font-semibold">
              {tech}
            </span>
          ))}
        </div>
        <a href={project.link} target="_blank" rel="noopener noreferrer"
          className="mt-3 inline-block text-cyan-600 dark:text-cyan-400 font-medium underline underline-offset-4 hover:text-emerald-400 transition">
          View Project →
        </a>
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All'
    ? allProjects
    : allProjects.filter((p) => p.category === activeCategory);

  return (
    <section className="relative py-20 px-6 md:px-12 bg-white dark:bg-[#0f0f0f] transition-colors duration-300 overflow-hidden">
      <AnimatedBlobs />

      <div className="relative max-w-7xl mx-auto z-10">
        {/* Section Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-center mt-8 mb-14 tracking-tight bg-clip-text text-transparent bg-gradient-to-tr from-cyan-400 via-emerald-500 to-purple-400 dark:from-green-400 dark:via-blue-400 dark:to-purple-400 drop-shadow select-none">
          🚀 Featured Projects
        </h2>

        {/* Category Tabs */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {categories.map((cat) => (
            <LuxuryTab
              key={cat}
              label={cat}
              active={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
              type="button"
            />
          ))}
        </div>

        {/* Project Cards */}
        <div className="grid gap-10 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project, index) => (
              // Use your own ProjectCard, or the GlassProjectCard here
              <GlassProjectCard key={index} project={project} />
            ))
          ) : (
            <p className="text-center text-gray-700 dark:text-gray-400 col-span-3">
              No projects found for this category.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
