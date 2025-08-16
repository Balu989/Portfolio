import React, { useState } from 'react';
import { Mail, User, MessageSquare, Phone, Github, Linkedin } from 'lucide-react';

// Luxury animated background blobs!
function AnimatedBlobs({ theme }) {
  return (
    <div aria-hidden className="absolute inset-0 pointer-events-none z-0 select-none">
      <div className={`absolute top-[-12vw] left-[-14vw] w-[40vw] h-[40vw] min-w-[220px] min-h-[220px] max-w-[420px] max-h-[420px] rounded-full
        ${theme === 'dark'
          ? 'bg-gradient-to-tr from-fuchsia-500 via-cyan-500 to-violet-500'
          : 'bg-gradient-to-br from-cyan-300 via-blue-200 to-violet-100'}
        opacity-25 blur-[8vw] animate-blob-slow`
      } />
      <div className={`absolute bottom-[-10vw] right-[-13vw] w-[27vw] h-[27vw] min-w-[120px] min-h-[120px] max-w-[300px] max-h-[300px] rounded-full
        ${theme === 'dark'
          ? 'bg-gradient-to-l from-pink-500 via-yellow-400 to-lime-400'
          : 'bg-gradient-to-tr from-yellow-200 via-pink-100 to-lime-100'}
        opacity-15 blur-[6vw] animate-blob-med`
      } />
    </div>
  );
}

// Luxury input field wrapper for premium look
function LuxuryInput({ label, icon: Icon, textarea, ...props }) {
  return (
    <div>
      <label className="flex items-center gap-2 font-medium text-gray-900 dark:text-white mb-1">
        <Icon size={19} />
        <span>{label}</span>
      </label>
      {textarea ? (
        <textarea
          {...props}
          rows={5}
          className="w-full mt-1 px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/50 shadow-inner dark:shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-400 placeholder-gray-400 dark:placeholder-gray-500 resize-none transition"
        />
      ) : (
        <input
          {...props}
          className="w-full mt-1 px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/50 shadow-inner dark:shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-400 placeholder-gray-400 dark:placeholder-gray-500 transition"
        />
      )}
    </div>
  );
}

// Luxury action button
function LuxuryButton({ children, ...props }) {
  return (
    <button
      {...props}
      className="w-full py-3 rounded-xl font-semibold text-lg bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 text-white shadow-xl hover:scale-105 hover:bg-gradient-to-tr focus:ring-2 focus:ring-cyan-400/40 active:scale-98 transition-all duration-150"
      style={{ letterSpacing: '0.02em' }}
    >
      {children}
    </button>
  );
}

function ContactInfoCard({ children, icon: Icon, href, label, color }) {
  return (
    <a
      href={href}
      aria-label={label}
      target={href?.startsWith('http') || href?.startsWith('mailto') || href?.startsWith('tel') ? "_blank" : undefined}
      rel={href?.startsWith('http') ? "noopener noreferrer" : undefined}
      className={`
        flex items-center gap-3 px-5 py-4 rounded-xl shadow-lg
        bg-white/60 dark:bg-slate-900/60 border border-white/20 dark:border-slate-800/40
        hover:scale-105 hover:bg-gradient-to-tl hover:from-cyan-50/80 hover:to-violet-50/80 dark:hover:bg-gradient-to-br dark:hover:from-slate-900/90 dark:hover:to-cyan-900/20
        transition-all duration-200 group
      `}
      style={{ color: color, textDecoration: 'none', minWidth: 0 }}
    >
      <Icon className="w-6 h-6 flex-shrink-0" style={color ? { color } : {}} />
      <span className="truncate text-base font-medium text-gray-700 dark:text-gray-100 group-hover:underline">
        {children}
      </span>
    </a>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '', email: '', message: ''
  });

  // You may want to pass real theme as needed
  const theme = "light";

  const handleChange = e => setFormData(f => ({
    ...f, [e.target.name]: e.target.value
  }));

  const handleSubmit = e => {
    e.preventDefault();
    window.alert("Message sent! (This is a demo)");
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section
      className="relative min-h-screen px-4 sm:px-8 md:px-20 py-16 bg-gradient-to-br from-white via-slate-100 to-white dark:from-[#16161a] dark:via-[#1a1b29] dark:to-[#191622] flex flex-col items-center overflow-hidden"
      style={{ fontFamily: 'Inter, ui-sans-serif, system-ui' }}
    >
      {/* Animated Blobs */}
      <AnimatedBlobs theme={theme} />

      <h1 className="text-4xl sm:text-5xl font-extrabold text-center mt-10 mb-12 tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 select-none drop-shadow-lg z-10">
        Get in Touch
      </h1>

      {/* Contact Form */}
      <form
        onSubmit={handleSubmit}
        className="relative z-10 max-w-xl w-full mx-auto bg-white/60 dark:bg-slate-900/60 rounded-3xl shadow-2xl border border-white/30 dark:border-slate-800/50 backdrop-blur-lg p-8 space-y-7"
        autoComplete="off"
      >
        <LuxuryInput
          label="Name"
          name="name"
          icon={User}
          type="text"
          autoComplete="name"
          required
          value={formData.name}
          onChange={handleChange}
          placeholder="Your Name"
        />
        <LuxuryInput
          label="Email"
          name="email"
          icon={Mail}
          type="email"
          autoComplete="email"
          required
          value={formData.email}
          onChange={handleChange}
          placeholder="your@email.com"
        />
        <LuxuryInput
          label="Message"
          name="message"
          icon={MessageSquare}
          textarea
          required
          value={formData.message}
          onChange={handleChange}
          placeholder="How can I help you?"
        />
        <LuxuryButton type="submit">
          Send Message
        </LuxuryButton>
      </form>

      {/* Contact Info Cards */}
      <div className="relative z-10 w-full max-w-3xl mx-auto mt-14">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-cyan-600 dark:text-cyan-400 tracking-tight mb-7">
          Or reach me directly
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
          <ContactInfoCard
            icon={Mail}
            href="mailto:your.email@example.com"
            label="Email"
            color="#c71610"
          >
            balasubramanyamtharani@gmail.com
          </ContactInfoCard>
          <ContactInfoCard
            icon={Phone}
            href="tel:+911234567890"
            label="Phone"
            color="#27a745"
          >
            +91 9676896898
          </ContactInfoCard>
          <ContactInfoCard
            icon={Linkedin}
            href="https://linkedin.com/in/yourprofile"
            label="LinkedIn"
            color="#0e76a8"
          >
            linkedin.com/in/balasubramanyam-tharani-2bb552342
          </ContactInfoCard>
          <ContactInfoCard
            icon={Github}
            href="https://github.com/yourusername"
            label="GitHub"
            color="#181717"
          >
            https://github.com/Balu989/
          </ContactInfoCard>
        </div>
      </div>
    </section>
  );
}
