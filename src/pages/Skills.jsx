import React, { useState, useMemo } from 'react';
import {
  BadgeCheck,
  Code,
  Layers,
  Wrench,
  Brain,
  BookOpen,
  ListChecks,
} from 'lucide-react';
import { useTheme } from '../components/theme-provider'; // Adjust path as needed

const categorizedSkills = {
  'Programming Languages': ['Java', 'Python', 'JavaScript', 'SQL'],
  Frameworks: ['Spring', 'Spring Boot', 'Flask', 'React.js', 'Tailwind CSS'],
  Tools: ['Git', 'GitHub', 'VS Code', 'Eclipse', 'Postman', 'Docker'],
  Technologies: ['Microsoft Azure', 'Machine Learning', 'Deep Learning', 'Scikit-learn', 'NumPy', 'Pandas', 'Streamlit'],
  Coursework: [
    'Data Structures and Algorithms',
    'OOP',
    'Operating Systems',
    'DBMS',
    'Software Engineering',
    'Computer Networks',
  ],
};

const categoryIcons = {
  All: ListChecks,
  'Programming Languages': Code,
  Frameworks: Layers,
  Tools: Wrench,
  Technologies: Brain,
  Coursework: BookOpen,
};
const categoryOrder = ['All', ...Object.keys(categorizedSkills)];

function AnimatedBlobs({ theme }) {
  return (
    <div aria-hidden className="pointer-events-none select-none">
      <div className={`absolute -top-52 -left-48 w-[400px] h-[400px] rounded-full
        ${theme === 'dark'
          ? 'bg-gradient-to-br from-green-500 via-blue-600 to-fuchsia-600'
          : 'bg-gradient-to-br from-green-400 via-blue-300 to-purple-200'}
        opacity-25 blur-[120px] z-0 animate-blob-slow
      `}/>
      <div className={`absolute -bottom-44 -right-48 w-[320px] h-[340px] rounded-full
        ${theme === 'dark'
          ? 'bg-gradient-to-tr from-indigo-500 via-pink-500 to-yellow-300'
          : 'bg-gradient-to-tr from-purple-400 via-pink-200 to-yellow-200'}
        opacity-20 blur-[100px] z-0 animate-blob-med
      `}/>
    </div>
  );
}

// CSS Animations for subtle blob movement (add these to your globals.css):
// .animate-blob-slow { animation: blobMove1 22s infinite alternate; }
// .animate-blob-med { animation: blobMove2 18s infinite alternate; }
// @keyframes blobMove1 { 0% {transform:translate(0,0);} 100% {transform:translate(60px,36px) scale(1.08);} }
// @keyframes blobMove2 { 0% {transform:translate(0,0);} 100% {transform:translate(-18px,-44px) scale(1.05);} }

function LuxuryButton({ active, children, ...props }) {
  return (
    <button
      {...props}
      className={`px-5 py-2 rounded-full font-semibold text-sm flex items-center gap-2 border 
        transition-all duration-300 ring-0
        ${active 
          ? 'bg-gradient-to-r from-[#4ade80] via-[#60a5fa] to-[#c084fc] text-white border-transparent shadow-lg scale-105'
          : 'bg-slate-900/5 dark:bg-slate-200/10 text-slate-500 dark:text-slate-200 border-slate-300/40 dark:border-slate-600/30 hover:text-[#53e9aa] hover:border-[#4ade80] hover:bg-[#ebfff7] dark:hover:bg-[#09332c]/40 scale-100'}
        relative overflow-hidden
      `}
      style={{letterSpacing:'.02em'}}
    >
      <span className="relative z-10">{children}</span>
      {active && (
        <span className="absolute inset-0 rounded-full pointer-events-none bg-gradient-to-tr from-white via-[#bbffe6] to-transparent opacity-15 blur-lg" />
      )}
    </button>
  );
}

function GlassSkillCard({ children, accentColor }) {
  return (
    <div className={`
      group relative overflow-hidden rounded-3xl p-6
      bg-white/70 dark:bg-slate-900/70 border-2 
      backdrop-blur-xl shadow-xl
      border-transparent
      hover:scale-[1.025] transition-all duration-300
    `}
      style={{
        borderImage: `linear-gradient(135deg, ${accentColor[0]}, ${accentColor[1]}) 1 stretch`,
        boxShadow: `0 8px 40px 0 ${accentColor[1]}33,0 1.5px 8px 0 #53e9aa20`
      }}
    >
      {children}
    </div>
  );
}

const accentPalettes = {
  'Programming Languages': ['#4ade80', '#60a5fa'],
  Frameworks: ['#c084fc', '#a5b4fc'],
  Tools: ['#fb7185', '#a3e635'],
  Technologies: ['#818cf8', '#d946ef'],
  Coursework: ['#facc15', '#4ade80'],
  All: ['#4ade80', '#c084fc'],
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { theme } = useTheme();

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'All') return categorizedSkills;
    return { [selectedCategory]: categorizedSkills[selectedCategory] };
  }, [selectedCategory]);

  return (
    <section
      className={`relative min-h-screen px-6 md:px-20 py-24 transition-colors duration-300
        ${theme === 'dark'
          ? 'bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white'
          : 'bg-gradient-to-br from-white via-slate-100 to-white text-gray-800'}
        font-inter
      `}
    >
      <AnimatedBlobs theme={theme} />

      {/* Animated Gradient Heading */}
      <h1 className="text-5xl md:text-6xl font-extrabold text-center mb-12 tracking-tight relative z-10 bg-clip-text text-transparent bg-gradient-to-r from-[#5dfab0] via-[#60a5fa] to-[#d49bfd] animate-gradient-x transition-colors duration-700">
        Skills &amp; Technologies
      </h1>

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-4 mb-14 z-10 relative">
        {categoryOrder.map(category => {
          const Icon = categoryIcons[category];
          return (
            <LuxuryButton
              key={category}
              active={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
              aria-pressed={selectedCategory === category}
              tabIndex={0}
            >
              <Icon size={17} />{category}
            </LuxuryButton>
          );
        })}
      </div>

      {/* Skill Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 relative z-10">
        {Object.entries(filteredSkills).map(([category, skills]) => {
          const [from, to] = accentPalettes[category] || [
            '#4ade80', '#60a5fa'
          ];
          return (
            <GlassSkillCard key={category} accentColor={[from, to]}>
              <div className="flex items-center gap-2 mb-4 pb-2">
                <span
                  className="h-7 w-7 flex items-center justify-center rounded-xl"
                  style={{
                    background: `linear-gradient(135deg, ${from}, ${to})`,
                    boxShadow: `0 2px 12px 0 ${to}33`
                  }}
                >
                  {React.createElement(categoryIcons[category], {
                    className: "text-white/90",
                    size: 18
                  })}
                </span>
                <h2
                  className="text-lg font-bold bg-clip-text text-transparent"
                  style={{
                    backgroundImage: `linear-gradient(90deg, ${from}, ${to})`,
                  }}
                >
                  {category}
                </h2>
              </div>
              <ul className="space-y-3 text-base mt-1">
                {skills.map((skill, i) => (
                  <li
                    key={skill}
                    className="flex items-center gap-2 rounded-lg px-2 py-1 transition-colors group cursor-pointer
                      text-gray-700 dark:text-slate-100
                      hover:bg-gradient-to-r hover:from-[#ebfff7] hover:to-[#ffebfb] dark:hover:from-[#122124] dark:hover:to-[#191722]
                      hover:text-[#4ade80] hover:pl-4 duration-200"
                  >
                    <BadgeCheck className="w-4 h-4 text-[#38bdf8]" />
                    {skill}
                  </li>
                ))}
              </ul>
            </GlassSkillCard>
          );
        })}
      </div>

      {/* Decorative bottom fade */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/5 h-36 bg-gradient-to-t from-white dark:from-black/90 to-transparent pointer-events-none" />
    </section>
  );
}
