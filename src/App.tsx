import { useState, useEffect, useRef } from 'react';
import {
  Code2, Globe, Palette, Server, Layout,
  Mail, Phone, MapPin, ExternalLink,
  ChevronDown, Send, Star, Users,
  Briefcase, ArrowRight, X, Menu, Heart, Zap,
  CheckCircle, Clock
} from 'lucide-react';

// Custom icon components
const Github = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);

const Linkedin = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

// ==================== TYPES ====================
interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  icon: string;
  gradient: string;
}

interface Testimonial {
  name: string;
  role: string;
  text: string;
  rating: number;
}

interface FAQ {
  question: string;
  answer: string;
}

// ==================== DATA ====================
const projects: Project[] = [
  {
    id: 1,
    title: 'Shopping Cart',
    description: 'A full-featured e-commerce shopping cart with product browsing, cart management, quantity controls, and real-time price calculations. Built with clean UI and smooth interactions.',
    tags: ['React', 'JavaScript', 'CSS'],
    icon: 'cart',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    id: 2,
    title: 'Pixel Quest Adventure',
    description: 'A fast-paced platformer game with smooth animations, responsive controls, coin collection, and obstacle dodging. Built to showcase game development and front-end logic skills.',
    tags: ['JavaScript', 'Canvas', 'Game Dev'],
    icon: 'game',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    id: 3,
    title: 'Sign-In System',
    description: 'A secure and elegant sign-in/sign-up system with form validation, password strength indicator, and smooth transitions between login and registration modes.',
    tags: ['React', 'Validation', 'UI/UX'],
    icon: 'auth',
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    id: 4,
    title: 'Weather Dashboard',
    description: 'A beautiful weather dashboard with city search, 5-day forecast, animated weather icons, temperature unit switching, and dynamic backgrounds based on weather conditions.',
    tags: ['React', 'API', 'Tailwind'],
    icon: 'weather',
    gradient: 'from-orange-500 to-amber-500',
  },
  {
    id: 5,
    title: 'Task Manager Pro',
    description: 'A professional task management app with categories, drag-and-drop, priority levels, search & filter, progress tracking, and local storage persistence.',
    tags: ['React', 'LocalStorage', 'Tailwind'],
    icon: 'task',
    gradient: 'from-rose-500 to-red-500',
  },
  {
    id: 6,
    title: 'Contact Form Builder',
    description: 'An interactive contact form with real-time validation, animated success states, multiple input types, and a clean modern design optimized for conversions.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    icon: 'form',
    gradient: 'from-indigo-500 to-violet-500',
  },
];

const testimonials: Testimonial[] = [
  {
    name: 'Ahmed Hassan',
    role: 'CEO, Tech Startup',
    text: 'Mohamed revamped our website completely. The performance improved dramatically, and the responsive design works perfectly across all devices. Highly recommended!',
    rating: 5,
  },
  {
    name: 'Sara Ahmed',
    role: 'Product Manager',
    text: 'Fast, efficient, and highly professional. Mohamed understood our design requirements and implemented them flawlessly. Great communication throughout the project.',
    rating: 5,
  },
  {
    name: 'Omar Khaled',
    role: 'Founder, E-commerce',
    text: 'Attention to detail is amazing. Every animation, interaction, and UI element was carefully crafted. The website feels modern and intuitive. Will work together again!',
    rating: 5,
  },
];

const faqs: FAQ[] = [
  {
    question: 'What technologies do you work with?',
    answer: 'I specialize in HTML, CSS, JavaScript, Tailwind CSS, Bootstrap, React.js, and Node.js. I also work with version control (Git) and API integration for dynamic web applications.',
  },
  {
    question: 'How long does it take to complete a project?',
    answer: 'Small projects like landing pages typically take 1-2 weeks. Larger websites or web apps can take 3-6 weeks depending on complexity and features. I provide a clear timeline before starting.',
  },
  {
    question: 'Do you provide responsive designs?',
    answer: 'Yes! All my projects are mobile-first and fully responsive, ensuring your website works smoothly on desktops, tablets, and smartphones.',
  },
  {
    question: 'How do we communicate during the project?',
    answer: 'I use email, phone, or project management tools to stay in touch. I provide regular updates and demos so you can track progress and give feedback.',
  },
  {
    question: 'Do you offer maintenance after delivery?',
    answer: 'Yes, I offer post-launch support and maintenance packages for updates, bug fixes, and improvements. You can choose hourly support or monthly retainers.',
  },
  {
    question: 'Can you improve an existing website?',
    answer: 'Absolutely! I can optimize existing websites for performance, responsiveness, and UI/UX improvements. I also help with bug fixes and feature enhancements.',
  },
];

const skills = [
  { name: 'HTML5', level: 95, color: '#e34f26', icon: 'html' },
  { name: 'CSS3', level: 90, color: '#1572b6', icon: 'css' },
  { name: 'JavaScript', level: 88, color: '#f7df1e', icon: 'js' },
  { name: 'Tailwind CSS', level: 85, color: '#06b6d4', icon: 'tailwind' },
  { name: 'Bootstrap', level: 88, color: '#7952b3', icon: 'bootstrap' },
  { name: 'React.js', level: 82, color: '#61dafb', icon: 'react' },
  { name: 'Node.js', level: 75, color: '#339933', icon: 'node' },
];

// ==================== PARTICLE BACKGROUND ====================
function ParticleBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {Array.from({ length: 40 }).map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full opacity-20"
          style={{
            width: Math.random() * 4 + 1 + 'px',
            height: Math.random() * 4 + 1 + 'px',
            left: Math.random() * 100 + '%',
            top: Math.random() * 100 + '%',
            background: `hsl(${Math.random() * 60 + 210}, 80%, 60%)`,
            animation: `float ${Math.random() * 10 + 6}s ease-in-out infinite`,
            animationDelay: `-${Math.random() * 10}s`,
          }}
        />
      ))}
    </div>
  );
}

// ==================== NAVBAR ====================
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { label: 'Home', href: '#home' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'About', href: '#about' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass-strong shadow-2xl shadow-black/20' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a href="#home" className="flex items-center gap-2 group">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-white text-sm sm:text-base group-hover:scale-110 transition-transform">
              MI
            </div>
            <span className="font-space font-bold text-lg sm:text-xl hidden sm:block">
              <span className="text-white">Mohamed</span>
              <span className="gradient-text"> Islam</span>
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm text-gray-300 hover:text-white rounded-lg hover:bg-white/5 transition-all duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden pb-6 animate-fade-in-up">
            <div className="glass rounded-2xl p-4 space-y-1">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-all"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

// ==================== HERO SECTION ====================
function HeroSection() {
  const [text, setText] = useState('');
  const fullText = 'Frontend Developer';
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setText(text + fullText[index]);
        setIndex(index + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [index, text, fullText]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center grid-pattern overflow-hidden">
      {/* Gradient orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '-3s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-fade-in-up">
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          <span className="text-sm text-gray-300">Available for freelance work</span>
        </div>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-space font-bold mb-6 animate-fade-in-up delay-200">
          <span className="text-white">Hi, I'm</span>
          <br />
          <span className="gradient-text">Mohamed Islam</span>
        </h1>

        {/* Typing effect */}
        <div className="text-xl sm:text-2xl md:text-3xl text-gray-400 mb-8 animate-fade-in-up delay-300 font-light">
          <span>{text}</span>
          <span className="border-r-2 border-blue-500 ml-1 animate-pulse" />
        </div>

        {/* Description */}
        <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto mb-12 animate-fade-in-up delay-400 leading-relaxed">
          I build modern, responsive, and interactive web applications with clean code and strong attention to detail. 
          My goal is to create smooth user experiences and visually appealing interfaces.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-500">
          <a
            href="#projects"
            className="btn-primary px-8 py-4 rounded-2xl text-white font-semibold text-lg flex items-center gap-2"
          >
            View My Work <ArrowRight size={20} />
          </a>
          <a
            href="#contact"
            className="px-8 py-4 rounded-2xl text-gray-300 font-semibold text-lg border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all flex items-center gap-2"
          >
            <Mail size={20} /> Contact Me
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 sm:gap-8 max-w-lg mx-auto mt-16 animate-fade-in-up delay-600">
          {[
            { number: '6+', label: 'Projects', icon: Briefcase },
            { number: '3+', label: 'Years Exp.', icon: Clock },
            { number: '10+', label: 'Happy Clients', icon: Users },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="flex items-center justify-center mb-2">
                <stat.icon size={18} className="text-blue-400 mr-1" />
                <span className="text-2xl sm:text-3xl font-bold gradient-text">{stat.number}</span>
              </div>
              <span className="text-xs sm:text-sm text-gray-500">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown size={28} className="text-gray-500" />
        </div>
      </div>
    </section>
  );
}

// ==================== SKILLS SECTION ====================
function SkillsSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const getSkillIcon = (icon: string) => {
    switch (icon) {
      case 'html': return <Code2 size={20} />;
      case 'css': return <Palette size={20} />;
      case 'js': return <Zap size={20} />;
      case 'react': return <Code2 size={20} />;
      case 'node': return <Server size={20} />;
      case 'tailwind': return <Palette size={20} />;
      case 'bootstrap': return <Layout size={20} />;
      default: return <Code2 size={20} />;
    }
  };

  return (
    <section id="skills" className="py-20 sm:py-32 relative" ref={ref}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-sm text-blue-400 mb-4">My Skills</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-space font-bold mb-4">
            <span className="gradient-text">Technologies</span> I Work With
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Proficient in modern web technologies to build fast, responsive, and beautiful applications.
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {skills.map((skill, i) => (
            <div
              key={skill.name}
              className="glass rounded-2xl p-6 card-hover group"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
                  style={{ background: skill.color }}
                >
                  {getSkillIcon(skill.icon)}
                </div>
                <span className="font-semibold text-white">{skill.name}</span>
              </div>
              <div className="w-full h-2 bg-gray-700/50 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full skill-bar-fill transition-all duration-1000"
                  style={{
                    width: visible ? `${skill.level}%` : '0%',
                    background: `linear-gradient(90deg, ${skill.color}, ${skill.color}88)`,
                    transitionDelay: `${i * 150}ms`,
                  }}
                />
              </div>
              <span className="text-sm text-gray-400 mt-2 block">{skill.level}%</span>
            </div>
          ))}
        </div>

        {/* What I do */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Globe, title: 'Responsive Design', desc: 'Mobile-first layouts that work on all devices' },
            { icon: Palette, title: 'UI/UX Design', desc: 'Clean and intuitive user interfaces' },
            { icon: Code2, title: 'Clean Code', desc: 'Well-structured and maintainable code' },
            { icon: Zap, title: 'Performance', desc: 'Optimized for speed and smooth interactions' },
          ].map((item, i) => (
            <div key={i} className="glass rounded-2xl p-6 card-hover text-center">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center mx-auto mb-4">
                <item.icon size={24} className="text-blue-400" />
              </div>
              <h3 className="font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== PROJECTS SECTION ====================
function ProjectsSection({ onOpenProject }: { onOpenProject: (id: number) => void }) {
  const getProjectIcon = (icon: string) => {
    switch (icon) {
      case 'cart': return '🛒';
      case 'game': return '🎮';
      case 'auth': return '🔐';
      case 'weather': return '🌤️';
      case 'task': return '📋';
      case 'form': return '📝';
      default: return '💻';
    }
  };

  return (
    <section id="projects" className="py-20 sm:py-32 relative">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-sm text-purple-400 mb-4">My Work</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-space font-bold mb-4">
            <span className="gradient-text">Selected Projects</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            A collection of projects showcasing my skills in web development, from e-commerce to games and productivity tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project, i) => (
            <div
              key={project.id}
              className="glass rounded-3xl overflow-hidden card-hover group"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {/* Card header */}
              <div className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden flex items-center justify-center`}>
                <div className="absolute inset-0 bg-black/10" />
                <span className="text-6xl relative z-10 group-hover:scale-125 transition-transform duration-500">
                  {getProjectIcon(project.icon)}
                </span>
                {/* Decorative circles */}
                <div className="absolute -top-8 -right-8 w-32 h-32 bg-white/10 rounded-full" />
                <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-white/5 rounded-full" />
              </div>

              {/* Card body */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{project.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-gray-300 border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action button */}
                <button
                  onClick={() => onOpenProject(project.id)}
                  className={`w-full py-3 rounded-xl bg-gradient-to-r ${project.gradient} text-white font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity`}
                >
                  <ExternalLink size={16} /> Live Demo
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== ABOUT SECTION ====================
function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-32 relative">
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-sm text-cyan-400 mb-4">About Me</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-space font-bold mb-4">
            <span className="gradient-text">Who Am I?</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Info */}
          <div className="space-y-6">
            <div className="glass rounded-3xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Mohamed Islam Mohamed El-Sayed</h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                A passionate Front-End Developer responsible for turning ideas and designs into real, interactive web pages 
                that users can see and use. I work with HTML, CSS, JavaScript, React.js, and Node.js to create smooth, 
                responsive, and visually appealing interfaces. My goal is to make the user experience simple, fast, and 
                enjoyable, while ensuring the website works perfectly on all devices.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Mail, label: 'Email', value: 'mi0579305@gmail.com' },
                  { icon: Phone, label: 'Phone', value: '01000972728' },
                  { icon: MapPin, label: 'Location', value: 'Egypt' },
                  { icon: Globe, label: 'Languages', value: 'Arabic, English' },
                ].map((info) => (
                  <div key={info.label} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <info.icon size={14} className="text-blue-400" />
                    </div>
                    <div>
                      <span className="text-xs text-gray-500 block">{info.label}</span>
                      <span className="text-sm text-gray-300">{info.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right - Process */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-6">How I Work</h3>
            {[
              { step: '01', title: 'Understand Requirements', desc: 'I discuss your project goals, target audience, and design ideas to understand exactly what you need.' },
              { step: '02', title: 'Design & Develop', desc: 'I create wireframes, build responsive layouts, and implement interactive features using modern technologies.' },
              { step: '03', title: 'Test & Deliver', desc: 'I test on multiple devices and browsers, refine based on feedback, and deliver a polished product.' },
            ].map((item, i) => (
              <div key={i} className="glass rounded-2xl p-6 card-hover flex gap-5">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-white text-lg">
                    {item.step}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-white text-lg mb-1">{item.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ==================== TESTIMONIALS SECTION ====================
function TestimonialsSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" className="py-20 sm:py-32 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-sm text-amber-400 mb-4">Testimonials</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-space font-bold mb-4">
            <span className="gradient-text">What Clients Say</span>
          </h2>
        </div>

        {/* Testimonial cards */}
        <div className="relative">
          <div className="glass rounded-3xl p-8 sm:p-12 text-center">
            <div className="flex justify-center gap-1 mb-6">
              {Array.from({ length: testimonials[active].rating }).map((_, i) => (
                <Star key={i} size={20} className="text-amber-400 fill-amber-400" />
              ))}
            </div>
            <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-8 italic">
              "{testimonials[active].text}"
            </p>
            <div>
              <p className="font-bold text-white text-lg">{testimonials[active].name}</p>
              <p className="text-gray-400 text-sm">{testimonials[active].role}</p>
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  i === active ? 'bg-blue-500 w-8' : 'bg-gray-600 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ==================== FAQ SECTION ====================
function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 sm:py-32 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-sm text-emerald-400 mb-4">FAQ</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-space font-bold mb-4">
            <span className="gradient-text">Frequently Asked</span> Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="glass rounded-2xl overflow-hidden card-hover">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full p-6 flex items-center justify-between text-left"
              >
                <span className="font-semibold text-white pr-4">{faq.question}</span>
                <div className={`flex-shrink-0 w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`}>
                  <ChevronDown size={16} className="text-gray-400" />
                </div>
              </button>
              <div className={`faq-answer ${openIndex === i ? 'open' : ''}`}>
                <div className="px-6 pb-6 text-gray-400 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== CONTACT SECTION ====================
function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="py-20 sm:py-32 relative">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-sm text-rose-400 mb-4">Get In Touch</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-space font-bold mb-4">
            <span className="gradient-text">Let's Work Together</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Have a project in mind? Share your idea, goals, and requirements. I'll get back to you with suggestions and options.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="glass rounded-3xl p-8">
              <h3 className="text-xl font-bold text-white mb-6">Contact Information</h3>
              <div className="space-y-5">
                {[
                  { icon: Mail, label: 'Email', value: 'mi0579305@gmail.com', href: 'mailto:mi0579305@gmail.com' },
                  { icon: Phone, label: 'Phone', value: '01000972728', href: 'tel:01000972728' },
                  { icon: MapPin, label: 'Location', value: 'Egypt', href: '#' },
                  { icon: Linkedin, label: 'LinkedIn', value: 'Mohamed Islam', href: 'http://www.linkedin.com/in/mohamed-islam-0423a5357' },
                  { icon: Github, label: 'GitHub', value: 'mi0579305-del', href: 'https://github.com/mi0579305-del' },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 transition-all group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <item.icon size={20} className="text-blue-400" />
                    </div>
                    <div>
                      <span className="text-xs text-gray-500 block">{item.label}</span>
                      <span className="text-gray-300 group-hover:text-white transition-colors">{item.value}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* CTA Card */}
            <div className="glass rounded-3xl p-8 bg-gradient-to-br from-blue-500/10 to-purple-500/10">
              <div className="flex items-center gap-3 mb-4">
                <Heart size={24} className="text-rose-400" />
                <h3 className="text-xl font-bold text-white">Ready to Build?</h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Share your project idea, goals, and requirements. I'll get back to you with suggestions and options. 
                Let's create something amazing together!
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass rounded-3xl p-8">
            <h3 className="text-xl font-bold text-white mb-6">Send Me a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Your Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-5 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Your Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full px-5 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Your Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={5}
                  className="w-full px-5 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              <button
                type="submit"
                className={`w-full py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-2 transition-all ${
                  sent
                    ? 'bg-emerald-500 text-white'
                    : 'btn-primary text-white'
                }`}
              >
                {sent ? (
                  <>
                    <CheckCircle size={20} /> Message Sent!
                  </>
                ) : (
                  <>
                    <Send size={20} /> Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==================== FOOTER ====================
function Footer() {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-white text-sm">
              MI
            </div>
            <span className="font-space font-bold text-white">Mohamed Islam</span>
          </div>

          <p className="text-gray-500 text-sm text-center">
            © {new Date().getFullYear()} Mohamed Islam. All rights reserved. Built with ❤️ and React.
          </p>

          <div className="flex items-center gap-4">
            <a href="https://github.com/mi0579305-del" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl glass flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all">
              <Github size={18} />
            </a>
            <a href="http://www.linkedin.com/in/mohamed-islam-0423a5357" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl glass flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all">
              <Linkedin size={18} />
            </a>
            <a href="mailto:mi0579305@gmail.com" className="w-10 h-10 rounded-xl glass flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all">
              <Mail size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ==================== PROJECT MODAL ====================
function ProjectModal({ projectId, onClose }: { projectId: number; onClose: () => void }) {
  const project = projects.find((p) => p.id === projectId);
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-5xl max-h-[90vh] glass-strong rounded-3xl overflow-hidden project-modal flex flex-col">
        {/* Header */}
        <div className={`p-4 sm:p-6 bg-gradient-to-r ${project.gradient} flex items-center justify-between flex-shrink-0`}>
          <h2 className="text-xl sm:text-2xl font-bold text-white">{project.title}</h2>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Project Content */}
        <div className="flex-1 overflow-y-auto">
          {projectId === 1 && <ShoppingCartProject />}
          {projectId === 2 && <PixelQuestProject />}
          {projectId === 3 && <SignInProject />}
          {projectId === 4 && <WeatherProject />}
          {projectId === 5 && <TaskManagerProject />}
          {projectId === 6 && <ContactFormProject />}
        </div>
      </div>
    </div>
  );
}

// ==================== PROJECT 1: SHOPPING CART ====================
function ShoppingCartProject() {
  interface CartItem {
    id: number;
    name: string;
    price: number;
    qty: number;
    emoji: string;
  }

  const products = [
    { id: 1, name: 'Wireless Headphones', price: 79.99, emoji: '🎧' },
    { id: 2, name: 'Smart Watch', price: 199.99, emoji: '⌚' },
    { id: 3, name: 'Laptop Stand', price: 49.99, emoji: '💻' },
    { id: 4, name: 'Mechanical Keyboard', price: 129.99, emoji: '⌨️' },
    { id: 5, name: 'USB-C Hub', price: 39.99, emoji: '🔌' },
    { id: 6, name: 'Webcam HD', price: 59.99, emoji: '📷' },
  ];

  const [cart, setCart] = useState<CartItem[]>([]);
  const [notification, setNotification] = useState('');

  const addToCart = (product: { id: number; name: string; price: number; emoji: string }) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setNotification(`${product.emoji} ${product.name} added!`);
    setTimeout(() => setNotification(''), 2000);
  };

  const updateQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="p-4 sm:p-6 bg-gray-900 min-h-full">
      {/* Notification */}
      {notification && (
        <div className="fixed top-24 right-6 z-[110] bg-emerald-500 text-white px-6 py-3 rounded-xl shadow-lg animate-fade-in-up">
          {notification}
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-bold text-white">🛒 Shop</h3>
        <div className="flex items-center gap-2 px-4 py-2 bg-blue-500/20 rounded-xl">
          <span className="text-blue-400 font-bold">{totalItems}</span>
          <span className="text-gray-400 text-sm">items</span>
          <span className="text-white font-bold ml-2">${total.toFixed(2)}</span>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {products.map((product) => (
          <div key={product.id} className="glass rounded-2xl p-5 card-hover">
            <div className="text-5xl mb-4 text-center">{product.emoji}</div>
            <h4 className="font-semibold text-white mb-1">{product.name}</h4>
            <p className="text-blue-400 font-bold text-lg mb-4">${product.price}</p>
            <button
              onClick={() => addToCart(product)}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold hover:opacity-90 transition-opacity text-sm"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* Cart */}
      {cart.length > 0 && (
        <div className="glass rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Your Cart</h3>
          <div className="space-y-3 mb-4">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{item.emoji}</span>
                  <div>
                    <span className="text-white font-medium text-sm">{item.name}</span>
                    <span className="text-gray-400 text-xs block">${item.price} each</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => updateQty(item.id, -1)} className="w-8 h-8 rounded-lg bg-white/10 text-white hover:bg-white/20 flex items-center justify-center">−</button>
                  <span className="text-white font-bold w-6 text-center">{item.qty}</span>
                  <button onClick={() => updateQty(item.id, 1)} className="w-8 h-8 rounded-lg bg-white/10 text-white hover:bg-white/20 flex items-center justify-center">+</button>
                  <span className="text-blue-400 font-bold ml-2 w-20 text-right">${(item.price * item.qty).toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-white/10 pt-4 flex items-center justify-between">
            <span className="text-gray-400 font-semibold">Total</span>
            <span className="text-2xl font-bold gradient-text">${total.toFixed(2)}</span>
          </div>
          <button className="w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-lg hover:opacity-90 transition-opacity">
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}

// ==================== PROJECT 2: PIXEL QUEST ====================
function PixelQuestProject() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const gameRef = useRef({
    player: { x: 50, y: 300, vy: 0, jumping: false, width: 30, height: 30 },
    coins: [] as { x: number; y: number; collected: boolean }[],
    obstacles: [] as { x: number; y: number; width: number; height: number }[],
    platforms: [] as { x: number; y: number; width: number }[],
    score: 0,
    speed: 3,
    gravity: 0.5,
    groundY: 350,
    frame: 0,
    running: false,
  });

  const initGame = () => {
    const game = gameRef.current;
    game.player = { x: 50, y: 300, vy: 0, jumping: false, width: 30, height: 30 };
    game.coins = [];
    game.obstacles = [];
    game.platforms = [
      { x: 200, y: 280, width: 100 },
      { x: 400, y: 240, width: 80 },
      { x: 600, y: 260, width: 120 },
    ];
    game.score = 0;
    game.speed = 3;
    game.frame = 0;
    game.running = true;
    setScore(0);
    setGameOver(false);
    setGameStarted(true);
  };

  useEffect(() => {
    if (!gameStarted || gameOver) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const game = gameRef.current;

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.code === 'Space' || e.code === 'ArrowUp') && !game.player.jumping) {
        game.player.vy = -12;
        game.player.jumping = true;
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    const gameLoop = () => {
      if (!game.running) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Background
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, '#1a1a2e');
      gradient.addColorStop(1, '#16213e');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Stars
      for (let i = 0; i < 30; i++) {
        const sx = (i * 37 + game.frame * 0.2) % canvas.width;
        const sy = (i * 23) % (canvas.height - 100);
        ctx.fillStyle = `rgba(255,255,255,${0.3 + Math.sin(game.frame * 0.05 + i) * 0.2})`;
        ctx.fillRect(sx, sy, 2, 2);
      }

      // Ground
      ctx.fillStyle = '#2d3748';
      ctx.fillRect(0, game.groundY, canvas.width, canvas.height - game.groundY);
      ctx.fillStyle = '#48bb78';
      ctx.fillRect(0, game.groundY, canvas.width, 4);

      // Platforms
      game.platforms.forEach((p) => {
        p.x -= game.speed;
        if (p.x + p.width < 0) {
          p.x = canvas.width + Math.random() * 200;
          p.y = 200 + Math.random() * 120;
        }
        ctx.fillStyle = '#4a5568';
        ctx.fillRect(p.x, p.y, p.width, 12);
        ctx.fillStyle = '#48bb78';
        ctx.fillRect(p.x, p.y, p.width, 3);
      });

      // Player physics
      game.player.vy += game.gravity;
      game.player.y += game.player.vy;

      // Ground collision
      if (game.player.y + game.player.height >= game.groundY) {
        game.player.y = game.groundY - game.player.height;
        game.player.vy = 0;
        game.player.jumping = false;
      }

      // Platform collision
      game.platforms.forEach((p) => {
        if (
          game.player.x + game.player.width > p.x &&
          game.player.x < p.x + p.width &&
          game.player.y + game.player.height >= p.y &&
          game.player.y + game.player.height <= p.y + 15 &&
          game.player.vy >= 0
        ) {
          game.player.y = p.y - game.player.height;
          game.player.vy = 0;
          game.player.jumping = false;
        }
      });

      // Draw player
      ctx.fillStyle = '#3b82f6';
      ctx.fillRect(game.player.x, game.player.y, game.player.width, game.player.height);
      ctx.fillStyle = '#60a5fa';
      ctx.fillRect(game.player.x + 4, game.player.y + 4, 8, 8);
      ctx.fillRect(game.player.x + 18, game.player.y + 4, 8, 8);

      // Spawn coins
      if (game.frame % 90 === 0) {
        game.coins.push({
          x: canvas.width,
          y: 200 + Math.random() * 130,
          collected: false,
        });
      }

      // Spawn obstacles
      if (game.frame % 120 === 0) {
        game.obstacles.push({
          x: canvas.width,
          y: game.groundY - 30 - Math.random() * 20,
          width: 25 + Math.random() * 15,
          height: 30 + Math.random() * 20,
        });
      }

      // Update & draw coins
      game.coins = game.coins.filter((c) => c.x > -20);
      game.coins.forEach((c) => {
        if (!c.collected) {
          c.x -= game.speed;
          ctx.fillStyle = '#fbbf24';
          ctx.beginPath();
          ctx.arc(c.x + 10, c.y + 10, 10, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#f59e0b';
          ctx.font = 'bold 12px Arial';
          ctx.fillText('$', c.x + 6, c.y + 14);

          // Collision
          if (
            game.player.x < c.x + 20 &&
            game.player.x + game.player.width > c.x &&
            game.player.y < c.y + 20 &&
            game.player.y + game.player.height > c.y
          ) {
            c.collected = true;
            game.score += 10;
            setScore(game.score);
          }
        }
      });

      // Update & draw obstacles
      game.obstacles = game.obstacles.filter((o) => o.x > -50);
      game.obstacles.forEach((o) => {
        o.x -= game.speed;
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(o.x, o.y, o.width, o.height);
        ctx.fillStyle = '#fca5a5';
        ctx.fillRect(o.x + 3, o.y + 3, o.width - 6, 4);

        // Collision
        if (
          game.player.x < o.x + o.width &&
          game.player.x + game.player.width > o.x &&
          game.player.y < o.y + o.height &&
          game.player.y + game.player.height > o.y
        ) {
          game.running = false;
          setGameOver(true);
        }
      });

      // Score display
      ctx.fillStyle = 'white';
      ctx.font = 'bold 18px Arial';
      ctx.fillText(`Score: ${game.score}`, 15, 30);

      game.frame++;
      game.speed = 3 + game.score / 100;

      if (game.running) {
        requestAnimationFrame(gameLoop);
      }
    };

    gameLoop();

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [gameStarted, gameOver]);

  return (
    <div className="p-4 sm:p-6 bg-gray-900 min-h-full flex flex-col items-center">
      <div className="text-center mb-4">
        <h3 className="text-2xl font-bold text-white mb-2">🎮 Pixel Quest Adventure</h3>
        <p className="text-gray-400 text-sm">Press Space or Arrow Up to jump! Collect coins and avoid obstacles.</p>
      </div>

      <div className="relative w-full max-w-3xl">
        <canvas
          ref={canvasRef}
          width={700}
          height={400}
          className="w-full rounded-2xl border-2 border-white/10"
          style={{ imageRendering: 'pixelated' }}
        />

        {!gameStarted && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-2xl">
            <button
              onClick={initGame}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-xl hover:opacity-90 transition-opacity"
            >
              🎮 Start Game
            </button>
          </div>
        )}

        {gameOver && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/70 rounded-2xl">
            <div className="text-center">
              <p className="text-4xl mb-4">💀</p>
              <p className="text-2xl font-bold text-white mb-2">Game Over!</p>
              <p className="text-xl text-amber-400 font-bold mb-6">Score: {score}</p>
              <button
                onClick={initGame}
                className="px-8 py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold hover:opacity-90 transition-opacity"
              >
                Play Again
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center gap-4">
        <div className="px-4 py-2 glass rounded-xl">
          <span className="text-amber-400 font-bold">Score: {score}</span>
        </div>
        <div className="px-4 py-2 glass rounded-xl">
          <span className="text-gray-400 text-sm">Speed: {(3 + score / 100).toFixed(1)}x</span>
        </div>
      </div>
    </div>
  );
}

// ==================== PROJECT 3: SIGN-IN ====================
function SignInProject() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirm: '' });
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!isLogin && !formData.name) errs.name = 'Name is required';
    if (!formData.email) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = 'Invalid email';
    if (!formData.password) errs.password = 'Password is required';
    else if (formData.password.length < 6) errs.password = 'Min 6 characters';
    if (!isLogin && formData.password !== formData.confirm) errs.confirm = 'Passwords don\'t match';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setFormData({ name: '', email: '', password: '', confirm: '' });
      }, 3000);
    }
  };

  const passwordStrength = () => {
    const p = formData.password;
    if (!p) return 0;
    let s = 0;
    if (p.length >= 6) s++;
    if (p.length >= 10) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  };

  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong', 'Excellent'][passwordStrength()];
  const strengthColor = ['', 'bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-emerald-500', 'bg-green-500'][passwordStrength()];

  return (
    <div className="p-4 sm:p-6 bg-gray-900 min-h-full flex items-center justify-center">
      <div className="w-full max-w-md">
        {success ? (
          <div className="glass rounded-3xl p-10 text-center animate-scale-in">
            <div className="text-6xl mb-4">✅</div>
            <h3 className="text-2xl font-bold text-white mb-2">
              {isLogin ? 'Welcome Back!' : 'Account Created!'}
            </h3>
            <p className="text-gray-400">
              {isLogin ? 'You have successfully signed in.' : 'Your account has been created successfully.'}
            </p>
          </div>
        ) : (
          <div className="glass rounded-3xl p-8">
            {/* Toggle */}
            <div className="flex bg-white/5 rounded-xl p-1 mb-8">
              <button
                onClick={() => { setIsLogin(true); setErrors({}); }}
                className={`flex-1 py-2.5 rounded-lg font-semibold text-sm transition-all ${
                  isLogin ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white' : 'text-gray-400'
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => { setIsLogin(false); setErrors({}); }}
                className={`flex-1 py-2.5 rounded-lg font-semibold text-sm transition-all ${
                  !isLogin ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white' : 'text-gray-400'
                }`}
              >
                Sign Up
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div>
                  <label className="text-sm text-gray-400 mb-1.5 block">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-gray-500 focus:outline-none transition-all ${
                      errors.name ? 'border-red-500' : 'border-white/10 focus:border-emerald-500/50'
                    }`}
                    placeholder="Enter your name"
                  />
                  {errors.name && <span className="text-red-400 text-xs mt-1 block">{errors.name}</span>}
                </div>
              )}

              <div>
                <label className="text-sm text-gray-400 mb-1.5 block">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-gray-500 focus:outline-none transition-all ${
                    errors.email ? 'border-red-500' : 'border-white/10 focus:border-emerald-500/50'
                  }`}
                  placeholder="Enter your email"
                />
                {errors.email && <span className="text-red-400 text-xs mt-1 block">{errors.email}</span>}
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-1.5 block">Password</label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-gray-500 focus:outline-none transition-all ${
                    errors.password ? 'border-red-500' : 'border-white/10 focus:border-emerald-500/50'
                  }`}
                  placeholder="Enter your password"
                />
                {errors.password && <span className="text-red-400 text-xs mt-1 block">{errors.password}</span>}
                {!isLogin && formData.password && (
                  <div className="mt-2">
                    <div className="flex gap-1 mb-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <div
                          key={i}
                          className={`h-1.5 flex-1 rounded-full transition-all ${
                            i < passwordStrength() ? strengthColor : 'bg-gray-700'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-gray-400">{strengthLabel}</span>
                  </div>
                )}
              </div>

              {!isLogin && (
                <div>
                  <label className="text-sm text-gray-400 mb-1.5 block">Confirm Password</label>
                  <input
                    type="password"
                    value={formData.confirm}
                    onChange={(e) => setFormData({ ...formData, confirm: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-gray-500 focus:outline-none transition-all ${
                      errors.confirm ? 'border-red-500' : 'border-white/10 focus:border-emerald-500/50'
                    }`}
                    placeholder="Confirm your password"
                  />
                  {errors.confirm && <span className="text-red-400 text-xs mt-1 block">{errors.confirm}</span>}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-lg hover:opacity-90 transition-opacity mt-2"
              >
                {isLogin ? 'Sign In' : 'Create Account'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

// ==================== PROJECT 4: WEATHER DASHBOARD ====================
function WeatherProject() {
  interface WeatherData {
    city: string;
    temp: number;
    condition: string;
    emoji: string;
    humidity: number;
    wind: number;
    forecast: { day: string; temp: number; emoji: string; condition: string }[];
  }

  const [search, setSearch] = useState('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [unit, setUnit] = useState<'C' | 'F'>('C');
  const [loading, setLoading] = useState(false);

  const mockData: Record<string, WeatherData> = {
    cairo: {
      city: 'Cairo, Egypt',
      temp: 32,
      condition: 'Sunny',
      emoji: '☀️',
      humidity: 45,
      wind: 15,
      forecast: [
        { day: 'Mon', temp: 33, emoji: '☀️', condition: 'Sunny' },
        { day: 'Tue', temp: 31, emoji: '⛅', condition: 'Partly Cloudy' },
        { day: 'Wed', temp: 29, emoji: '🌤️', condition: 'Mostly Sunny' },
        { day: 'Thu', temp: 30, emoji: '☀️', condition: 'Sunny' },
        { day: 'Fri', temp: 34, emoji: '🔥', condition: 'Hot' },
      ],
    },
    london: {
      city: 'London, UK',
      temp: 18,
      condition: 'Cloudy',
      emoji: '☁️',
      humidity: 72,
      wind: 22,
      forecast: [
        { day: 'Mon', temp: 17, emoji: '🌧️', condition: 'Rainy' },
        { day: 'Tue', temp: 16, emoji: '🌧️', condition: 'Rainy' },
        { day: 'Wed', temp: 19, emoji: '⛅', condition: 'Partly Cloudy' },
        { day: 'Thu', temp: 20, emoji: '🌤️', condition: 'Mostly Sunny' },
        { day: 'Fri', temp: 18, emoji: '☁️', condition: 'Cloudy' },
      ],
    },
    'new york': {
      city: 'New York, USA',
      temp: 25,
      condition: 'Partly Cloudy',
      emoji: '⛅',
      humidity: 58,
      wind: 18,
      forecast: [
        { day: 'Mon', temp: 26, emoji: '☀️', condition: 'Sunny' },
        { day: 'Tue', temp: 24, emoji: '⛅', condition: 'Partly Cloudy' },
        { day: 'Wed', temp: 22, emoji: '🌧️', condition: 'Rainy' },
        { day: 'Thu', temp: 23, emoji: '🌤️', condition: 'Mostly Sunny' },
        { day: 'Fri', temp: 27, emoji: '☀️', condition: 'Sunny' },
      ],
    },
    tokyo: {
      city: 'Tokyo, Japan',
      temp: 28,
      condition: 'Clear',
      emoji: '🌙',
      humidity: 65,
      wind: 12,
      forecast: [
        { day: 'Mon', temp: 29, emoji: '☀️', condition: 'Sunny' },
        { day: 'Tue', temp: 27, emoji: '⛅', condition: 'Partly Cloudy' },
        { day: 'Wed', temp: 26, emoji: '🌧️', condition: 'Rainy' },
        { day: 'Thu', temp: 28, emoji: '☀️', condition: 'Sunny' },
        { day: 'Fri', temp: 30, emoji: '☀️', condition: 'Hot' },
      ],
    },
    paris: {
      city: 'Paris, France',
      temp: 22,
      condition: 'Mostly Sunny',
      emoji: '🌤️',
      humidity: 55,
      wind: 14,
      forecast: [
        { day: 'Mon', temp: 23, emoji: '☀️', condition: 'Sunny' },
        { day: 'Tue', temp: 21, emoji: '⛅', condition: 'Partly Cloudy' },
        { day: 'Wed', temp: 20, emoji: '🌧️', condition: 'Rainy' },
        { day: 'Thu', temp: 22, emoji: '🌤️', condition: 'Mostly Sunny' },
        { day: 'Fri', temp: 24, emoji: '☀️', condition: 'Sunny' },
      ],
    },
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!search.trim()) return;
    setLoading(true);
    setTimeout(() => {
      const key = search.toLowerCase().trim();
      const found = mockData[key] || {
        city: `${search.charAt(0).toUpperCase() + search.slice(1)}, World`,
        temp: Math.floor(Math.random() * 30) + 5,
        condition: ['Sunny', 'Cloudy', 'Rainy', 'Clear'][Math.floor(Math.random() * 4)],
        emoji: ['☀️', '☁️', '🌧️', '🌙'][Math.floor(Math.random() * 4)],
        humidity: Math.floor(Math.random() * 60) + 30,
        wind: Math.floor(Math.random() * 25) + 5,
        forecast: Array.from({ length: 5 }).map((_, i) => ({
          day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
          temp: Math.floor(Math.random() * 30) + 5,
          emoji: ['☀️', '☁️', '🌧️', '🌤️'][Math.floor(Math.random() * 4)],
          condition: ['Sunny', 'Cloudy', 'Rainy', 'Partly Cloudy'][Math.floor(Math.random() * 4)],
        })),
      };
      setWeather(found);
      setLoading(false);
    }, 800);
  };

  const displayTemp = (t: number) => (unit === 'F' ? Math.round(t * 9 / 5 + 32) : t);

  return (
    <div className="p-4 sm:p-6 bg-gray-900 min-h-full">
      {/* Search */}
      <form onSubmit={handleSearch} className="flex gap-3 mb-8">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search city (try: Cairo, London, Tokyo, Paris, New York)"
          className="flex-1 px-5 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50 transition-all"
        />
        <button
          type="submit"
          className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold hover:opacity-90 transition-opacity flex-shrink-0"
        >
          🔍 Search
        </button>
      </form>

      {loading && (
        <div className="text-center py-12">
          <div className="inline-block w-10 h-10 border-4 border-orange-500/30 border-t-orange-500 rounded-full animate-spin" />
          <p className="text-gray-400 mt-4">Fetching weather data...</p>
        </div>
      )}

      {!loading && !weather && (
        <div className="text-center py-16">
          <span className="text-7xl block mb-4">🌍</span>
          <p className="text-gray-400 text-lg">Search for a city to see weather</p>
          <p className="text-gray-500 text-sm mt-2">Try: Cairo, London, Tokyo, Paris, New York</p>
        </div>
      )}

      {!loading && weather && (
        <div className="animate-fade-in-up">
          {/* Unit toggle */}
          <div className="flex justify-end mb-4">
            <button
              onClick={() => setUnit(unit === 'C' ? 'F' : 'C')}
              className="px-4 py-2 rounded-xl glass text-white font-semibold text-sm hover:bg-white/10 transition-all"
            >
              °{unit} → °{unit === 'C' ? 'F' : 'C'}
            </button>
          </div>

          {/* Current weather */}
          <div className="glass rounded-3xl p-8 text-center mb-6">
            <span className="text-8xl block mb-4">{weather.emoji}</span>
            <h3 className="text-3xl font-bold text-white mb-2">{weather.city}</h3>
            <p className="text-6xl font-bold gradient-text mb-2">{displayTemp(weather.temp)}°{unit}</p>
            <p className="text-gray-400 text-lg">{weather.condition}</p>

            <div className="grid grid-cols-2 gap-4 mt-6 max-w-sm mx-auto">
              <div className="glass rounded-xl p-4">
                <span className="text-2xl">💧</span>
                <p className="text-gray-400 text-sm mt-1">Humidity</p>
                <p className="text-white font-bold">{weather.humidity}%</p>
              </div>
              <div className="glass rounded-xl p-4">
                <span className="text-2xl">💨</span>
                <p className="text-gray-400 text-sm mt-1">Wind</p>
                <p className="text-white font-bold">{weather.wind} km/h</p>
              </div>
            </div>
          </div>

          {/* Forecast */}
          <h4 className="text-xl font-bold text-white mb-4">5-Day Forecast</h4>
          <div className="grid grid-cols-5 gap-3">
            {weather.forecast.map((day) => (
              <div key={day.day} className="glass rounded-2xl p-4 text-center card-hover">
                <p className="text-gray-400 text-sm font-medium mb-2">{day.day}</p>
                <span className="text-3xl block mb-2">{day.emoji}</span>
                <p className="text-white font-bold">{displayTemp(day.temp)}°</p>
                <p className="text-gray-500 text-xs mt-1">{day.condition}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ==================== PROJECT 5: TASK MANAGER ====================
function TaskManagerProject() {
  interface Task {
    id: number;
    text: string;
    done: boolean;
    priority: 'low' | 'medium' | 'high';
    category: string;
    createdAt: number;
  }

  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, text: 'Build portfolio website', done: true, priority: 'high', category: 'Work', createdAt: Date.now() - 86400000 },
    { id: 2, text: 'Learn React hooks', done: false, priority: 'medium', category: 'Learning', createdAt: Date.now() - 43200000 },
    { id: 3, text: 'Design landing page', done: false, priority: 'high', category: 'Work', createdAt: Date.now() - 21600000 },
    { id: 4, text: 'Read documentation', done: false, priority: 'low', category: 'Learning', createdAt: Date.now() },
  ]);
  const [newTask, setNewTask] = useState('');
  const [newPriority, setNewPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [newCategory, setNewCategory] = useState('Work');
  const [filter, setFilter] = useState<'all' | 'active' | 'done'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks((prev) => [
      {
        id: Date.now(),
        text: newTask.trim(),
        done: false,
        priority: newPriority,
        category: newCategory,
        createdAt: Date.now(),
      },
      ...prev,
    ]);
    setNewTask('');
  };

  const toggleTask = (id: number) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const deleteTask = (id: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const filteredTasks = tasks
    .filter((t) => {
      if (filter === 'active') return !t.done;
      if (filter === 'done') return t.done;
      return true;
    })
    .filter((t) => t.text.toLowerCase().includes(searchQuery.toLowerCase()));

  const doneCount = tasks.filter((t) => t.done).length;
  const progress = tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0;

  const priorityColors = {
    low: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    medium: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    high: 'bg-red-500/20 text-red-400 border-red-500/30',
  };

  return (
    <div className="p-4 sm:p-6 bg-gray-900 min-h-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <h3 className="text-2xl font-bold text-white">📋 Task Manager</h3>
        <div className="flex items-center gap-3">
          <div className="glass rounded-xl px-4 py-2">
            <span className="text-gray-400 text-sm">Progress: </span>
            <span className="text-white font-bold">{progress}%</span>
          </div>
          <div className="w-32 h-2 bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-rose-500 to-red-500 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Add task */}
      <form onSubmit={addTask} className="glass rounded-2xl p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Add a new task..."
            className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500/50 transition-all"
          />
          <select
            value={newPriority}
            onChange={(e) => setNewPriority(e.target.value as 'low' | 'medium' | 'high')}
            className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none cursor-pointer"
          >
            <option value="low" className="bg-gray-800">🟢 Low</option>
            <option value="medium" className="bg-gray-800">🟡 Medium</option>
            <option value="high" className="bg-gray-800">🔴 High</option>
          </select>
          <select
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none cursor-pointer"
          >
            <option value="Work" className="bg-gray-800">Work</option>
            <option value="Learning" className="bg-gray-800">Learning</option>
            <option value="Personal" className="bg-gray-800">Personal</option>
          </select>
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-red-500 text-white font-semibold hover:opacity-90 transition-opacity flex-shrink-0"
          >
            + Add
          </button>
        </div>
      </form>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="🔍 Search tasks..."
          className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500/50 transition-all text-sm"
        />
        <div className="flex gap-2">
          {(['all', 'active', 'done'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                filter === f
                  ? 'bg-gradient-to-r from-rose-500 to-red-500 text-white'
                  : 'glass text-gray-400 hover:text-white'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Tasks */}
      <div className="space-y-3">
        {filteredTasks.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <span className="text-4xl block mb-3">📭</span>
            <p>No tasks found</p>
          </div>
        )}
        {filteredTasks.map((task) => (
          <div
            key={task.id}
            className={`glass rounded-xl p-4 flex items-center gap-4 card-hover ${
              task.done ? 'opacity-60' : ''
            }`}
          >
            <button
              onClick={() => toggleTask(task.id)}
              className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                task.done
                  ? 'bg-emerald-500 border-emerald-500'
                  : 'border-gray-500 hover:border-rose-500'
              }`}
            >
              {task.done && <span className="text-white text-xs">✓</span>}
            </button>

            <div className="flex-1 min-w-0">
              <p className={`font-medium ${task.done ? 'line-through text-gray-500' : 'text-white'}`}>
                {task.text}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span className={`text-xs px-2 py-0.5 rounded-md border ${priorityColors[task.priority]}`}>
                  {task.priority}
                </span>
                <span className="text-xs text-gray-500">{task.category}</span>
              </div>
            </div>

            <button
              onClick={() => deleteTask(task.id)}
              className="w-8 h-8 rounded-lg hover:bg-red-500/20 text-gray-500 hover:text-red-400 flex items-center justify-center transition-all flex-shrink-0"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="mt-6 glass rounded-2xl p-4 flex items-center justify-around text-center">
        <div>
          <p className="text-2xl font-bold text-white">{tasks.length}</p>
          <p className="text-xs text-gray-500">Total</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-amber-400">{tasks.length - doneCount}</p>
          <p className="text-xs text-gray-500">Active</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-emerald-400">{doneCount}</p>
          <p className="text-xs text-gray-500">Done</p>
        </div>
      </div>
    </div>
  );
}

// ==================== PROJECT 6: CONTACT FORM ====================
function ContactFormProject() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = 'Required';
    if (!form.email.trim()) errs.email = 'Required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email';
    if (!form.message.trim()) errs.message = 'Required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      }, 4000);
    }
  };

  if (submitted) {
    return (
      <div className="p-4 sm:p-6 bg-gray-900 min-h-full flex items-center justify-center">
        <div className="glass rounded-3xl p-12 text-center animate-scale-in max-w-md">
          <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-emerald-400" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-3">Message Sent!</h3>
          <p className="text-gray-400">Thank you for reaching out. I'll get back to you within 24 hours.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 bg-gray-900 min-h-full flex items-center justify-center">
      <div className="w-full max-w-2xl">
        <div className="glass rounded-3xl p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-2">📝 Contact Form</h3>
            <p className="text-gray-400 text-sm">Fill out the form below and I'll get back to you soon.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="text-sm text-gray-400 mb-1.5 block">Name *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-gray-500 focus:outline-none transition-all ${
                    errors.name ? 'border-red-500' : 'border-white/10 focus:border-indigo-500/50'
                  }`}
                  placeholder="Your name"
                />
                {errors.name && <span className="text-red-400 text-xs mt-1 block">{errors.name}</span>}
              </div>
              <div>
                <label className="text-sm text-gray-400 mb-1.5 block">Email *</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-gray-500 focus:outline-none transition-all ${
                    errors.email ? 'border-red-500' : 'border-white/10 focus:border-indigo-500/50'
                  }`}
                  placeholder="your@email.com"
                />
                {errors.email && <span className="text-red-400 text-xs mt-1 block">{errors.email}</span>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="text-sm text-gray-400 mb-1.5 block">Phone</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 transition-all"
                  placeholder="+20 1XX XXX XXXX"
                />
              </div>
              <div>
                <label className="text-sm text-gray-400 mb-1.5 block">Subject</label>
                <select
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-indigo-500/50 transition-all cursor-pointer"
                >
                  <option value="" className="bg-gray-800">Select subject</option>
                  <option value="web" className="bg-gray-800">Web Development</option>
                  <option value="design" className="bg-gray-800">UI/UX Design</option>
                  <option value="consult" className="bg-gray-800">Consultation</option>
                  <option value="other" className="bg-gray-800">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-400 mb-1.5 block">Message *</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={5}
                className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-gray-500 focus:outline-none transition-all resize-none ${
                  errors.message ? 'border-red-500' : 'border-white/10 focus:border-indigo-500/50'
                }`}
                placeholder="Tell me about your project..."
              />
              {errors.message && <span className="text-red-400 text-xs mt-1 block">{errors.message}</span>}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 text-white font-bold text-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              <Send size={20} /> Submit Form
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// ==================== MAIN APP ====================
export default function App() {
  const [activeProject, setActiveProject] = useState<number | null>(null);

  return (
    <div className="min-h-screen grid-pattern">
      <ParticleBackground />
      <Navbar />
      <HeroSection />
      <SkillsSection />
      <ProjectsSection onOpenProject={setActiveProject} />
      <AboutSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
      <Footer />

      {/* Project Modal */}
      {activeProject && (
        <ProjectModal
          projectId={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </div>
  );
}
