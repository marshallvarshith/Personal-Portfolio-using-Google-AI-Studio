import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { 
  Terminal, Shield, Cpu, Lock, ChevronRight, Hash, Wifi, 
  AlertCircle, Eye, FileCode, Server, Globe, Mail, ExternalLink, Download, 
  CheckCircle, Briefcase, Award, Menu, X, ChevronUp, Circle
} from "lucide-react";

// --- GLOBAL STYLES ---
const Styles = () => (
  <style>{`
    .tech-grid {
      background-image: linear-gradient(rgba(30, 41, 59, 0.5) 1px, transparent 1px),
      linear-gradient(90deg, rgba(30, 41, 59, 0.5) 1px, transparent 1px);
      background-size: 40px 40px;
    }
    
    .glass-panel {
      background: rgba(15, 23, 42, 0.6);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(148, 163, 184, 0.1);
    }

    .glass-nav {
      background: rgba(2, 6, 23, 0.85);
      backdrop-filter: blur(8px);
    }

    .typing-cursor::after {
      content: '|';
      animation: blink 1s step-start infinite;
      margin-left: 2px;
      color: #38bdf8;
    }
    @keyframes blink { 50% { opacity: 0; } }

    .glow-hover:hover {
      box-shadow: 0 0 20px rgba(56, 189, 248, 0.3);
    }
    
    /* Smooth transition for side dots */
    .nav-dot {
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
  `}</style>
);

// --- NAVIGATION CONTROLLER ---
const Navigation = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Optimized Scroll Handler
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          // Check scroll position for styling
          setScrolled(window.scrollY > 50);

          // Check active section
          const sections = ['home', 'about', 'projects', 'certs', 'contact'];
          
          // Default to home if near top
          if (window.scrollY < 100) {
            setActiveSection('home');
            ticking = false;
            return;
          }

          // Find the section currently in view
          for (const section of sections) {
            const element = document.getElementById(section);
            if (element) {
              const rect = element.getBoundingClientRect();
              // If top of section is within the viewport middle area or it covers the screen
              if ((rect.top <= 300 && rect.bottom >= 300)) {
                setActiveSection(section);
                break;
              }
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'certs', label: 'Certifications' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* 1. TOP NAVBAR */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-nav border-b border-slate-800 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 font-mono text-cyan-400 font-bold text-xl z-50 cursor-pointer" onClick={() => scrollToSection('home')}>
            <Terminal size={24} />
            <span>Varshith Kumar N</span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8">
            {navLinks.map((link, idx) => (
              <button 
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`text-sm font-medium transition-colors hover:text-cyan-400 ${activeSection === link.id ? 'text-cyan-400' : 'text-slate-400'}`}
              >
                <span className="font-mono text-cyan-600/50 mr-1">0{idx + 1}.</span>
                {link.label}
              </button>
            ))}
          </div>
          
          <div className="hidden md:flex items-center gap-4">
            {/* Direct Link to Resume File. 
                NOTE: Place 'resume.pdf' in the same folder as index.html. 
                Removing the leading slash '/' helps if the site is not at the domain root. */}
            <a 
              href="https://drive.google.com/file/d/1rBV3LXMK2x6_e2579ccC9eQoYnVJTluy/view?usp=sharing" 
              target="_blank"
              rel="noopener noreferrer"
              download= "https://drive.google.com/file/d/1rBV3LXMK2x6_e2579ccC9eQoYnVJTluy/view?usp=sharing"
              className="px-4 py-2 text-sm font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/50 rounded hover:bg-cyan-500/20 transition-all flex items-center gap-2"
            >
              <Download size={16} /> Resume.pdf
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-slate-200 z-50"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Full Screen Menu */}
        <div className={`fixed inset-0 bg-slate-950/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-8 transition-transform duration-300 md:hidden ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`text-2xl font-bold ${activeSection === link.id ? 'text-cyan-400' : 'text-slate-400'}`}
            >
              {link.label}
            </button>
          ))}
           <a 
              href="resume.pdf" 
              target="_blank"
              rel="noopener noreferrer"
              download="resume.pdf"
              className="mt-4 px-8 py-3 bg-cyan-600 text-white rounded font-bold flex items-center gap-2"
            >
              <Download size={20} /> Download Resume
            </a>
        </div>
      </nav>

      {/* 2. SIDE DOT NAVIGATION (Quick Access) */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-4">
        {navLinks.map((link) => (
          <div key={link.id} className="group relative flex items-center justify-end">
            <div className="absolute right-8 px-2 py-1 bg-slate-800 text-slate-200 text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              {link.label}
            </div>
            <button
              onClick={() => scrollToSection(link.id)}
              className={`nav-dot w-3 h-3 rounded-full border border-cyan-500/50 transition-all duration-300 ${
                activeSection === link.id 
                  ? 'bg-cyan-400 scale-125 shadow-[0_0_10px_rgba(34,211,238,0.5)]' 
                  : 'bg-transparent hover:bg-cyan-500/30'
              }`}
              aria-label={`Scroll to ${link.label}`}
            />
          </div>
        ))}
      </div>

      {/* 3. SCROLL TO TOP BUTTON */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-8 right-8 z-40 p-3 bg-cyan-600 text-white rounded-full shadow-lg hover:bg-cyan-500 transition-all duration-300 transform ${scrolled ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'}`}
        aria-label="Scroll to top"
      >
        <ChevronUp size={24} />
      </button>
    </>
  );
};

// --- HERO SECTION ---
const Hero = () => {
  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center pt-20 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 tech-grid -z-10 opacity-30"></div>
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700 text-cyan-400 text-xs font-mono mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            Open to Work
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-slate-100 mb-6 tracking-tight">
            Securing the <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Digital Frontier
            </span>
          </h1>
          
          <p className="text-slate-400 text-lg mb-8 max-w-lg leading-relaxed">
            I'm Varshith Kumar, a Highly motivated Computer Science Engineering graduate specialized in IOT, Cyber Security and Blockchain Technology with strong knowledge and enthusiasm over technologies to solve real-world problems. Skilled in Python, SQL and hands-on experience in Network traffic analysis and Web application security, identifying and mitigating potential risks and vulnerabilities using industry level tools such as Burpsuite, Nmap, Kali Linux. Leveraging deep understanding in TCP/IP Protocols, OWASP 10 vulnerabilities and Cloud services.
          </p>
          
          <div className="flex gap-4">
            <button 
              onClick={() => scrollTo('projects')}
              className="px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-semibold rounded-lg transition-all shadow-lg shadow-cyan-500/20 flex items-center gap-2"
            >
              View Projects <ChevronRight size={18} />
            </button>
            <button 
              onClick={() => scrollTo('contact')}
              className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-lg transition-all border border-slate-700"
            >
              Contact Me
            </button>
          </div>
        </div>

        {/* Terminal Window Graphic */}
        <div className="hidden md:block">
          <div className="glass-panel rounded-lg overflow-hidden shadow-2xl shadow-black/50 border border-slate-700/50">
            <div className="bg-slate-900 px-4 py-2 flex items-center gap-2 border-b border-slate-800">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              <div className="ml-2 text-xs text-slate-500 font-mono">varshith@kali-linux: ~</div>
            </div>
            <div className="p-6 font-mono text-sm text-slate-300 space-y-4">
              <div>
                <span className="text-green-400">➜</span> <span className="text-cyan-400">~</span> <span className="text-slate-100">whoami</span>
              </div>
              <div className="pl-4 border-l-2 border-slate-700 text-slate-400">
                Name: Varshith Kumar N<br/>
                Status: Open to Work<br/>
                Specialty: Cyber Security Analyst | VAPT Practitioner | Web & Network Security | Python Automation | GCP
              </div>
              
              <div>
                <span className="text-green-400">➜</span> <span className="text-cyan-400">~</span> <span className="text-slate-100">./list_skills.sh</span>
              </div>
              <div className="grid grid-cols-2 gap-2 pl-4 text-cyan-300">
                <span>[+] Python</span>
                <span>[+] Nmap</span>
                <span>[+] Burpsuite</span>
                <span>[+] Kali Linux</span>
                <span>[+] Penetration Testing</span>
                <span>[+] Nessus</span>
                <span>[+] Network Security</span>
              </div>

              <div>
                <span className="text-green-400">➜</span> <span className="text-cyan-400">~</span> <span className="typing-cursor"></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- ABOUT & EXPERIENCE ---
const About = () => {
  const experiences = [
    {
      role: "Cybersecurity Intern",
      company: "Elevate Labs Pvt Ltd",
      period: "Sept 2025 - Nov 2025",
      desc: `• Configured and deployed Nessus Essentials in a lab environment to perform vulnerability assessments on Windows and Linux.
             • Configured iptables rules locally to leverage understanding on network traffic filters and access control lists.
             • Performed packet inspection using Wireshark to analyse network protocols (TCP/IP).
             • Analysed scan results to filter false positives and documented them in a detailed technical report with recommended patches.`,
    },
    {
      role: "Web Application Penetration Testing",
      company: "Cypros Technologies Pvt Ltd",
      period: "Feb 2025 - Jun 2025",
      desc: `• Configured and deployed Nessus Essentials in a lab environment to perform vulnerability assessments on Windows and Linux.
             • Configured iptables rules locally to leverage understanding on network traffic filters and access control lists.
             • Performed packet inspection using Wireshark to analyse network protocols (TCP/IP).
             • Analysed scan results to filter false positives and documented them in a detailed technical report with recommended patches.`,
    }
  ];

  return (
    <section id="about" className="py-24 bg-slate-950 relative">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl font-bold text-slate-100">Professional Experience</h2>
          <div className="h-px bg-slate-800 flex-grow"></div>
        </div>

        <div className="space-y-12">
          {/* Education Block */}
          <div className="relative pl-8 border-l border-slate-800">
            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-950 border-2 border-cyan-500"></div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-2">
              <h3 className="text-xl font-bold text-slate-200">B.E. Computer Science Engineering (Iot & Cybersecurity Including Blockchain Technology) </h3>
              <span className="text-sm px-2 py-1 bg-slate-800 rounded text-slate-400 font-mono">2021 - 2025</span>
            </div>
            <div className="text-cyan-500 font-medium mb-2">SEA College Of Engineering And Technology</div>
          </div>

          {/* Work Experience Blocks */}
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative pl-8 border-l border-slate-800">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-950 border-2 border-slate-600"></div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-2">
                <h3 className="text-xl font-bold text-slate-200">{exp.role}</h3>
                <span className="text-sm px-2 py-1 bg-slate-800 rounded text-slate-400 font-mono">{exp.period}</span>
              </div>
              <div className="text-slate-300 font-medium mb-2">{exp.company}</div>
              <p className="text-slate-400 leading-relaxed whitespace-pre-line">{exp.desc}</p>
            </div>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="mt-20">
           <h3 className="text-xl font-bold text-slate-100 mb-6">Technical Arsenal</h3>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['Network Security', 'Penetration Testing', 'Python / Bash', 'Linux Admin', 'SIEM / Splunk', 'Wireshark', 'Cryptography', 'Docker'].map(skill => (
                <div key={skill} className="bg-slate-900 border border-slate-800 rounded p-3 text-center text-slate-300 hover:border-cyan-500/50 hover:text-cyan-400 transition-colors cursor-default">
                  {skill}
                </div>
              ))}
           </div>
        </div>
      </div>
    </section>
  );
};

// --- PROJECTS ---
const Projects = () => {
  const projects = [
    {
      title: "Decentralized data storage through blockchain using IPFS",
      desc: "Developed a Blockchain based decentralised storage system distributed over the p2p IPFS network with AES encryption.",
      tags: ["Blockchain" , "Python" , "werkzeug" , "IPFS" , "HTML" , "sqlite" , "flask"],
      type: "Web App",
      icon: Lock,
      link: "https://github.com/marshallvarshith/DECENTRALIZED-DATA-STORAGE-THROUGH-BLOCKCHAIN-USING-IPFS" // REPLACE with actual link
    },
    {
      title: "Personal firewall using python",
      desc: "Developed a local firewall using python to understand firewall configuration, routing tables and network traffic.",
      tags: ["Kali Linux", "Python", "iptables" , "scapy"],
      type: "Tool",
      icon: AlertCircle,
      link: "https://github.com/marshallvarshith/Personal-Firewall-using-python" // REPLACE with actual link
    },
     {
      title: "Vibe Coding a Snake game with GCP",
      desc: "Created a simple cyber themed snake game with Google AI Studio and deployed in GCP.",
      tags: ["Google AI Studio", "typescript", "GCP"],
      type: "Game",
      icon: Wifi,
      link: "https://github.com/marshallvarshith/Vibe-Coding-Snake-Game-With-GCP" 
    },
    /*{
      title: "Vuln_Scanner_Web",
      desc: "Automated scanner for OWASP Top 10 vulnerabilities in legacy apps.",
      tags: ["Go", "Docker", "Security"],
      type: "Tool",
      icon: Eye,
      link: "#"
    },
    {
      title: "Keylogger_Hunter",
      desc: "Kernel-level driver utilizing heuristics to flag unauthorized input hooks.",
      tags: ["C", "Windows API", "Kernel"],
      type: "Driver",
      icon: Shield,
      link: "#"
    },
    {
      title: "Phish_Sim_Framework",
      desc: "Educational platform for training employees against social engineering.",
      tags: ["PHP", "MySQL", "Education"],
      type: "Web App",
      icon: Mail,
      link: "#"
    }*/
  ];

  return (
    <section id="projects" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-4">Project Repository</h2>
          <p className="text-slate-400 max-w-2xl">
            A collection of security tools, scripts, and applications. Click on the icon to view the source code or deployment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => {
            const Icon = project.icon;
            return (
              <div key={idx} className="group bg-slate-950 border border-slate-800 rounded-xl p-6 hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-900/10 transition-all duration-300 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-slate-900 rounded-lg group-hover:bg-cyan-950/30 transition-colors">
                    <Icon className="text-cyan-500" size={24} />
                  </div>
                  <a 
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-600 group-hover:text-cyan-400 transition-colors hover:bg-slate-900 p-2 rounded-full"
                    title="View Project Source"
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>
                
                <h3 className="text-xl font-bold text-slate-200 mb-2 group-hover:text-cyan-400 transition-colors">
                  <a href={project.link} target="_blank" rel="noopener noreferrer">{project.title}</a>
                </h3>
                <p className="text-slate-400 text-sm mb-6 flex-grow leading-relaxed">
                  {project.desc}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-medium px-2.5 py-1 bg-slate-900 text-slate-400 border border-slate-800 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// --- CERTIFICATIONS ---
const Certifications = () => {
  const certifications = [
    {
      title: "Google Cybersecurity Professional",
      issuer: "Google",
      date: "2026",
      desc: "Beginner-level Python, Linux, SQL, Security Information and Event Management (SIEM) tools, and Intrusion Detection Systems (IDS). They know how to identify common cybersecurity risks, threats, and vulnerabilities, as well as the techniques to mitigate. ",
      id: "VYU6YV7YTTRY",
      link: "https://www.coursera.org/verify/professional-cert/VYU6YV7YTTRY" // REPLACE with credential URL
    },
    {
      title: "Oracle Cloud Certified Foundations Associate",
      issuer: "Oracle",
      date: "2025",
      desc: "Oracle cloud infrastructure, networking, access management, services, compliance.",
      id: "1Z0-1085-25",
      link: "https://drive.google.com/file/d/1VxOuwS7TzvWjR5_iyR9_YKRhGY1ec6ip/view?usp=sharing" // REPLACE with credential URL
    },
    {
      title: "Certificate in Cyber Security",
      issuer: "Minitry of Electronics and Information Technology",
      date: "2024",
      desc: "Hands-on training in Python, Linux, SQL, and Incident Response tools.",
      id: "FSP/2024/12/10193605",
      link: "https://drive.google.com/file/d/1g4a17-dAfZDzn4Vawhx3wBZXFFoot3i2/view?usp=sharing" // REPLACE with credential URL
    }
  ];

  return (
    <section id="certs" className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-slate-900/50 to-transparent pointer-events-none"></div>
      
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-12">
          <Award className="text-cyan-500" size={32} />
          <h2 className="text-3xl font-bold text-slate-100">Professional Certifications</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert, idx) => (
            <div key={idx} className="bg-slate-900/50 border border-slate-800 p-6 rounded-lg flex flex-col hover:bg-slate-900 transition-colors">
              <div className="flex items-start gap-4 mb-4">
                <div className="mt-1">
                  <CheckCircle className="text-green-500" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-200">{cert.title}</h3>
                  <p className="text-slate-500 text-sm mb-2">Issued by {cert.issuer} • {cert.date}</p>
                  <p className="text-slate-400 text-sm">{cert.desc}</p>
                  <div className="mt-3 text-xs font-mono text-slate-600">ID: {cert.id}</div>
                </div>
              </div>
              <div className="mt-auto pl-10">
                <a 
                  href={cert.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-mono border border-slate-700 rounded text-slate-400 hover:text-cyan-400 hover:border-cyan-500 transition-all bg-slate-950"
                >
                  <ExternalLink size={12} /> VIEW_CREDENTIAL
                </a>
              </div>
            </div>
          ))}
          
           <div className="border border-dashed border-slate-700 p-6 rounded-lg flex items-center justify-center text-center bg-slate-900/20">
            <div>
              <div className="text-slate-500 font-bold mb-1">CEH (In Progress)</div>
              <div className="text-sm text-slate-600">Certified Ethical Hacker</div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full mt-3 overflow-hidden">
                <div className="h-full bg-cyan-600 w-2/3"></div>
              </div>
              <div className="text-xs text-cyan-600 mt-1 font-mono text-right">35% Complete</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- CONTACT ---
const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-slate-900">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <div className="inline-block p-4 rounded-full bg-cyan-900/20 mb-6">
          <Mail className="text-cyan-400" size={32} />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-6">Initialize Communication</h2>
        <p className="text-slate-400 text-lg mb-10">
          I am currently open to new opportunities in Security Analysis, SOC Operations, and Penetration Testing.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            <a 
              href="mailto:marshallvarshith@gmail.com" 
              className="flex items-center justify-center gap-2 p-4 bg-slate-950 border border-slate-800 rounded hover:border-cyan-500/50 hover:text-cyan-400 transition-all text-slate-300"
            >
              <Mail size={18} /> Email Me
            </a>
            <a 
              href="http://www.linkedin.com/in/varshith-kumar-n-091915280" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-4 bg-slate-950 border border-slate-800 rounded hover:border-cyan-500/50 hover:text-cyan-400 transition-all text-slate-300"
            >
              <Globe size={18} /> LinkedIn
            </a>
            <a 
              href="https://github.com/marshallvarshith" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-4 bg-slate-950 border border-slate-800 rounded hover:border-cyan-500/50 hover:text-cyan-400 transition-all text-slate-300"
            >
              <FileCode size={18} /> GitHub
            </a>
        </div>

        <div className="text-sm text-slate-600 font-mono">
          <p>© 2026 Varshith Kumar N. All systems nominal.</p>
          <p className="mt-2">Built with React & Tailwind CSS.</p>
        </div>
      </div>
    </section>
  );
};

// --- APP ---
const App = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-cyan-500/30 selection:text-cyan-200">
      <Styles />
      <Navigation />
      <Hero />
      <About />
      <Projects />
      <Certifications />
      <Contact />
    </div>
  );
};

const root = createRoot(document.getElementById("root"));
root.render(<App />);

export default App;
