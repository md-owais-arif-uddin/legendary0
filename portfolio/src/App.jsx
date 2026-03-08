import { useState, useEffect } from 'react'
import {
  Home, User, Briefcase, Mail, Github, Linkedin, Twitter,
  ExternalLink, Code2, Layers, Zap, Globe, Terminal,
  ChevronDown, Star, GitFork, ArrowUpRight, Cpu, Database,
  Palette, Box, MessageSquare, Phone,
} from 'lucide-react'

// ─── DATA ──────────────────────────────────────────────────────────────────────

const skills = [
  { name: 'React & Next.js',  level: 95, color: 'from-cyan-400 to-blue-500',     icon: <Layers   size={16} /> },
  { name: 'TypeScript',       level: 90, color: 'from-blue-400 to-indigo-500',   icon: <Code2    size={16} /> },
  { name: 'Node.js & APIs',   level: 88, color: 'from-green-400 to-emerald-500', icon: <Terminal size={16} /> },
  { name: 'UI/UX & Design',   level: 85, color: 'from-purple-400 to-pink-500',   icon: <Palette  size={16} /> },
  { name: 'Cloud & DevOps',   level: 80, color: 'from-orange-400 to-red-500',    icon: <Globe    size={16} /> },
  { name: 'Databases',        level: 82, color: 'from-yellow-400 to-amber-500',  icon: <Database size={16} /> },
]

const projects = [
  {
    title: 'NovaMind AI',
    description: 'An AI-powered SaaS platform for content generation with real-time streaming, custom model fine-tuning, and team workspaces.',
    tags: ['Next.js', 'OpenAI', 'Prisma', 'Stripe'],
    color: 'from-cyan-500/20 to-blue-600/20',
    glow: 'rgba(34,211,238,0.3)',
    accent: 'text-cyan-400',
    borderHover: 'group-hover:border-cyan-500/50',
    stars: 482,
    forks: 91,
  },
  {
    title: 'Orbit Design System',
    description: 'A production-ready, accessible component library built with Radix UI and Tailwind CSS. 50+ components, dark-mode native.',
    tags: ['React', 'Tailwind', 'Storybook', 'Radix'],
    color: 'from-purple-500/20 to-pink-600/20',
    glow: 'rgba(168,85,247,0.3)',
    accent: 'text-purple-400',
    borderHover: 'group-hover:border-purple-500/50',
    stars: 1240,
    forks: 203,
  },
  {
    title: 'FlowState',
    description: 'Real-time collaborative Kanban board with live cursors, drag-and-drop, and rich-text inline editing built for remote teams.',
    tags: ['React', 'Socket.io', 'MongoDB', 'Redis'],
    color: 'from-emerald-500/20 to-teal-600/20',
    glow: 'rgba(52,211,153,0.3)',
    accent: 'text-emerald-400',
    borderHover: 'group-hover:border-emerald-500/50',
    stars: 718,
    forks: 134,
  },
]

const techStack = [
  'React', 'Next.js', 'TypeScript', 'Node.js',
  'PostgreSQL', 'Redis', 'Docker', 'AWS',
  'Figma', 'GraphQL', 'Prisma', 'Tailwind CSS',
]

const navItems = [
  { id: 'hero',     icon: <Home      size={20} />, label: 'Home'     },
  { id: 'about',   icon: <User      size={20} />, label: 'About'    },
  { id: 'projects',icon: <Briefcase size={20} />, label: 'Projects' },
  { id: 'contact', icon: <Mail      size={20} />, label: 'Contact'  },
]

// ─── AURORA BACKGROUND ────────────────────────────────────────────────────────

function Aurora() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div
        className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-blue-600/15 blur-[120px] animate-pulse"
        style={{ animationDuration: '8s' }}
      />
      <div
        className="absolute top-[20%] right-[-15%] w-[500px] h-[500px] rounded-full bg-purple-600/15 blur-[120px] animate-pulse"
        style={{ animationDuration: '10s', animationDelay: '2s' }}
      />
      <div
        className="absolute bottom-[10%] left-[20%] w-[400px] h-[400px] rounded-full bg-cyan-500/10 blur-[100px] animate-pulse"
        style={{ animationDuration: '12s', animationDelay: '4s' }}
      />
      <div
        className="absolute bottom-[-10%] right-[10%] w-[450px] h-[450px] rounded-full bg-pink-600/10 blur-[110px] animate-pulse"
        style={{ animationDuration: '9s', animationDelay: '1s' }}
      />
    </div>
  )
}

// ─── FLOATING DOCK ────────────────────────────────────────────────────────────

function FloatingDock() {
  const [active, setActive]     = useState('hero')
  const [hovered, setHovered]   = useState(null)

  // Track active section on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { threshold: 0.5 },
    )
    navItems.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setActive(id)
  }

  const socials = [
    { label: 'GitHub',   icon: <Github   size={18} />, href: '#' },
    { label: 'LinkedIn', icon: <Linkedin size={18} />, href: '#' },
    { label: 'Twitter',  icon: <Twitter  size={18} />, href: '#' },
  ]

  const DockItem = ({ label, icon, onClick, isActive }) => (
    <div className="relative flex flex-col items-center">
      {hovered === label && (
        <span className="absolute -top-9 px-2 py-1 text-xs font-medium text-white bg-white/10 backdrop-blur-md border border-white/10 rounded-lg whitespace-nowrap">
          {label}
        </span>
      )}
      <button
        onClick={onClick}
        onMouseEnter={() => setHovered(label)}
        onMouseLeave={() => setHovered(null)}
        className={`
          relative flex items-center justify-center rounded-xl
          transition-all duration-300 ease-out
          ${hovered === label ? 'w-14 h-14 -translate-y-2' : 'w-11 h-11'}
          ${isActive
            ? 'bg-gradient-to-br from-blue-500/40 to-purple-500/40 text-white border border-white/20'
            : 'bg-white/5 text-gray-400 hover:text-white border border-transparent hover:border-white/10'}
        `}
      >
        {icon}
        {isActive && (
          <span className="absolute -bottom-1.5 w-1 h-1 rounded-full bg-cyan-400" />
        )}
      </button>
    </div>
  )

  return (
    <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-end gap-2 px-5 py-3 rounded-2xl bg-white/5 backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
        {navItems.map((item) => (
          <DockItem
            key={item.id}
            label={item.label}
            icon={item.icon}
            onClick={() => scrollTo(item.id)}
            isActive={active === item.id}
          />
        ))}

        <div className="w-px h-8 bg-white/10 mx-1" />

        {socials.map((s) => (
          <div key={s.label} className="relative flex flex-col items-center">
            {hovered === s.label && (
              <span className="absolute -top-9 px-2 py-1 text-xs font-medium text-white bg-white/10 backdrop-blur-md border border-white/10 rounded-lg whitespace-nowrap">
                {s.label}
              </span>
            )}
            <a
              href={s.href}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={() => setHovered(s.label)}
              onMouseLeave={() => setHovered(null)}
              className={`
                flex items-center justify-center rounded-xl w-11 h-11
                bg-white/5 text-gray-400 hover:text-white
                border border-transparent hover:border-white/10
                transition-all duration-300 ease-out
                ${hovered === s.label ? '-translate-y-2' : ''}
              `}
            >
              {s.icon}
            </a>
          </div>
        ))}
      </div>
    </nav>
  )
}

// ─── HERO ─────────────────────────────────────────────────────────────────────

function HeroSection() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { const t = setTimeout(() => setMounted(true), 80); return () => clearTimeout(t) }, [])

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center pb-32 overflow-hidden">
      {/* Central radial accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-gradient-radial from-blue-600/8 to-transparent blur-3xl pointer-events-none" />

      <div className={`relative z-10 transition-all duration-1000 ease-out ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-sm text-gray-300 mb-8">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Available for new opportunities
        </div>

        {/* Name / headline */}
        <h1 className="text-6xl sm:text-7xl lg:text-8xl xl:text-[7rem] font-black tracking-tighter leading-none mb-6">
          <span className="block text-white">Alex</span>
          <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent pb-2">
            Rivera
          </span>
        </h1>

        <p className="text-xl sm:text-2xl text-gray-400 max-w-2xl mx-auto mb-6 font-light leading-relaxed">
          Full-Stack Engineer & Creative Developer crafting{' '}
          <span className="text-white font-medium">exceptional digital experiences</span>{' '}
          at the intersection of design and technology.
        </p>

        {/* Tags */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {['5+ Years Exp.', '20+ Projects Shipped', 'Open Source Contributor'].map((t) => (
            <span
              key={t}
              className="px-3 py-1 text-sm text-gray-400 bg-white/5 border border-white/10 rounded-full"
            >
              {t}
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-lg shadow-[0_0_40px_rgba(59,130,246,0.4)] hover:shadow-[0_0_60px_rgba(59,130,246,0.6)] transition-all duration-500 hover:scale-[1.04] active:scale-95 overflow-hidden"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
            <span className="relative flex items-center gap-2">
              <Phone size={18} /> Hire Me
            </span>
          </button>

          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 text-white font-semibold text-lg hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:scale-[1.02] active:scale-95"
          >
            View My Work
          </button>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-gray-600 animate-bounce">
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        <ChevronDown size={14} />
      </div>
    </section>
  )
}

// ─── BENTO ABOUT ─────────────────────────────────────────────────────────────

function BentoAboutSection() {
  return (
    <section id="about" className="relative px-6 py-24 max-w-6xl mx-auto">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-purple-600/10 blur-[100px] pointer-events-none" />

      <div className="relative z-10">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-purple-400 tracking-widest uppercase mb-3">Who I Am</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white">About Me</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:auto-rows-[200px]">

          {/* Bio — spans 2 cols × 2 rows */}
          <div className="md:col-span-2 md:row-span-2 p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 hover:bg-white/[0.07] transition-all duration-500 group flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/30 to-cyan-500/30 border border-blue-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <User size={26} className="text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">The Builder</h3>
              <p className="text-gray-400 leading-relaxed">
                I'm a full-stack engineer with a deep passion for building products that users actually love.
                I obsess over performance, accessibility, and micro-interactions that make software feel alive.
              </p>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mt-4">
              When I'm not shipping, I'm contributing to open source, writing technical deep-dives, or prototyping ideas that bring me joy.
            </p>
          </div>

          {/* Location */}
          <div className="md:col-span-1 p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 hover:bg-white/[0.07] transition-all duration-500 group flex flex-col justify-between">
            <Globe size={22} className="text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
            <div>
              <p className="text-gray-500 text-xs mb-1">Based In</p>
              <p className="text-white font-bold">San Francisco, CA</p>
              <p className="text-gray-500 text-xs">Open to remote globally</p>
            </div>
          </div>

          {/* Years */}
          <div className="md:col-span-1 p-6 rounded-3xl bg-gradient-to-br from-blue-500/15 to-cyan-500/10 backdrop-blur-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-500 group flex flex-col justify-between">
            <Zap size={22} className="text-yellow-400 group-hover:scale-110 transition-transform duration-300" />
            <div>
              <p className="text-5xl font-black text-white">5+</p>
              <p className="text-gray-400 text-sm">Years of Experience</p>
            </div>
          </div>

          {/* Projects stat */}
          <div className="md:col-span-1 p-6 rounded-3xl bg-gradient-to-br from-emerald-500/15 to-green-500/10 backdrop-blur-xl border border-emerald-500/20 hover:border-emerald-400/40 transition-all duration-500 group flex flex-col justify-between">
            <Box size={22} className="text-emerald-400 group-hover:scale-110 transition-transform duration-300" />
            <div>
              <p className="text-5xl font-black text-white">20+</p>
              <p className="text-gray-400 text-sm">Projects Shipped</p>
            </div>
          </div>

          {/* Stars stat */}
          <div className="md:col-span-1 p-6 rounded-3xl bg-gradient-to-br from-yellow-500/15 to-amber-500/10 backdrop-blur-xl border border-yellow-500/20 hover:border-yellow-400/40 transition-all duration-500 group flex flex-col justify-between">
            <Star size={22} className="text-yellow-400 group-hover:scale-110 transition-transform duration-300" />
            <div>
              <p className="text-5xl font-black text-white">3.2k</p>
              <p className="text-gray-400 text-sm">GitHub Stars</p>
            </div>
          </div>

          {/* Skill bars */}
          <div className="md:col-span-2 p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-500 flex flex-col justify-center">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-5">Proficiency</p>
            <div className="space-y-4">
              {skills.slice(0, 4).map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-xs text-gray-400 mb-1.5">
                    <span className="flex items-center gap-1.5">{skill.icon} {skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tech stack */}
          <div className="md:col-span-4 p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-500">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4">Tech Stack</p>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 text-sm font-medium text-gray-300 bg-white/5 border border-white/10 rounded-xl hover:border-cyan-500/40 hover:text-cyan-300 hover:bg-cyan-500/5 transition-all duration-300 cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

// ─── PROJECTS ─────────────────────────────────────────────────────────────────

function ProjectCard({ project }) {
  return (
    <div className="group relative rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-3 cursor-pointer">
      {/* Gradient base */}
      <div className={`absolute inset-0 bg-gradient-to-br ${project.color}`} />
      <div className="absolute inset-0 bg-[#09090b]/60 backdrop-blur-xl" />

      {/* Border */}
      <div className={`absolute inset-0 rounded-3xl border border-white/10 ${project.borderHover} transition-all duration-500`} />

      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ boxShadow: `0 30px 60px -15px ${project.glow}` }}
      />

      {/* Content */}
      <div className="relative z-10 p-8">
        <div className="flex items-start justify-between mb-6">
          <div className="p-3 rounded-2xl bg-white/10 border border-white/10 group-hover:scale-110 transition-transform duration-300">
            <Cpu size={22} className={project.accent} />
          </div>
          <a
            href="#"
            className={`flex items-center gap-1.5 text-sm font-medium ${project.accent} opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300`}
          >
            Live Demo <ArrowUpRight size={14} />
          </a>
        </div>

        <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-6 group-hover:text-gray-300 transition-colors duration-300">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-medium text-gray-300 bg-white/5 border border-white/10 rounded-full group-hover:border-white/20 transition-colors duration-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 pt-4 border-t border-white/5">
          <span className="flex items-center gap-1.5 text-sm text-gray-500 group-hover:text-gray-400 transition-colors duration-300">
            <Star size={13} className="text-yellow-500" /> {project.stars.toLocaleString()}
          </span>
          <span className="flex items-center gap-1.5 text-sm text-gray-500 group-hover:text-gray-400 transition-colors duration-300">
            <GitFork size={13} className="text-blue-400" /> {project.forks}
          </span>
          <a
            href="#"
            className="ml-auto flex items-center gap-1.5 text-sm text-gray-500 hover:text-white transition-colors duration-300 group/link"
          >
            <Github size={14} />
            <span className="group-hover/link:underline">Source</span>
            <ExternalLink size={11} className="opacity-0 group-hover/link:opacity-100 transition-opacity duration-200" />
          </a>
        </div>
      </div>
    </div>
  )
}

function ProjectsSection() {
  return (
    <section id="projects" className="relative px-6 py-24 max-w-6xl mx-auto">
      <div className="absolute top-0 right-0 w-[500px] h-[400px] bg-cyan-600/8 blur-[120px] pointer-events-none" />

      <div className="relative z-10">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-cyan-400 tracking-widest uppercase mb-3">My Work</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">Featured Projects</h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            A curated selection of projects I've built, shipped, and maintained in production.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={i} project={project} />
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:scale-[1.02] active:scale-95 font-medium"
          >
            <Github size={17} /> View All on GitHub <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  )
}

// ─── CONTACT ──────────────────────────────────────────────────────────────────

function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent]  = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 3500)
  }

  const contactDetails = [
    { icon: <Mail size={19} className="text-blue-400" />, label: 'Email', value: 'alex@devfolio.io', sub: 'Reply within 24 hours' },
    { icon: <MessageSquare size={19} className="text-purple-400" />, label: 'Chat', value: '@alexrivera', sub: 'Available on Discord' },
    { icon: <Globe size={19} className="text-cyan-400" />, label: 'Timezone', value: 'PST (UTC −8)', sub: 'Mon–Fri, 9am–6pm' },
  ]

  return (
    <section id="contact" className="relative px-6 py-24 max-w-5xl mx-auto pb-48">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-blue-600/10 blur-[120px] pointer-events-none" />

      <div className="relative z-10">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-blue-400 tracking-widest uppercase mb-3">Get In Touch</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">Let's Build Together</h2>
          <p className="text-gray-400 max-w-lg mx-auto">
            Have a project in mind or just want to chat? I'm always open to exciting new opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Info panel */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {contactDetails.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 hover:bg-white/[0.07] transition-all duration-300 group"
              >
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform duration-300 shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mb-0.5">{item.label}</p>
                  <p className="text-white font-semibold">{item.value}</p>
                  <p className="text-gray-500 text-xs">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/15 transition-all duration-300 flex flex-col gap-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                { key: 'name',  type: 'text',  placeholder: 'Your name'       },
                { key: 'email', type: 'email', placeholder: 'you@example.com' },
              ].map(({ key, type, placeholder }) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-gray-400 mb-2 capitalize">{key}</label>
                  <input
                    type={type}
                    required
                    value={form[key]}
                    onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                    placeholder={placeholder}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-blue-500/60 focus:bg-white/[0.07] transition-all duration-300"
                  />
                </div>
              ))}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                placeholder="Tell me about your project..."
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-blue-500/60 focus:bg-white/[0.07] transition-all duration-300 resize-none"
              />
            </div>

            <button
              type="submit"
              className={`
                w-full py-4 rounded-2xl font-semibold text-white transition-all duration-500
                ${sent
                  ? 'bg-emerald-600/80 border border-emerald-500/40'
                  : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-[0_0_50px_rgba(59,130,246,0.5)] hover:scale-[1.02] active:scale-95'}
              `}
            >
              {sent ? (
                <span className="flex items-center justify-center gap-2">
                  <Star size={17} className="text-emerald-300" /> Message Sent!
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <Mail size={17} /> Send Message
                </span>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="min-h-screen bg-[#09090b] text-white selection:bg-blue-500/30 selection:text-blue-100 overflow-x-hidden">
      <Aurora />
      <main className="relative z-10">
        <HeroSection />
        <BentoAboutSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <FloatingDock />
    </div>
  )
}
