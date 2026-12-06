import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X, MapPin, ExternalLink, Code2, Layers3, Radio, GraduationCap, Award, Terminal, Cpu } from "lucide-react";

const experience = [{
  role: "Software Engineer Intern", company: "IIT Delhi", guide: "Guided by Prof. Sudeep Narayan Banerjee",
  project: "IntelliHire — Hybrid Explainable AI Job Recommendation Platform", duration: "May ’26 — Jul ’26",
  certificate: "https://drive.google.com/file/d/1k8Wikr4qpmYn8ePNe_V96kpke0iK2Ekd/view?usp=sharing",
  points: [
    "Designed and built an AI job recommendation platform across 8 Spring Boot microservices, with Eureka discovery and an API Gateway.",
    "Built a hybrid ML pipeline with FastAPI, PyTorch and Sentence-Transformers, combining semantic similarity, skill matching and prediction into explainable results.",
    "Developed three role-based React 19 portals and implemented JWT/OAuth2 authentication with Redis-backed brute-force protection.",
    "Created a live cross-service log dashboard, containerized 10 services with Docker, and evaluated Kubernetes versus single-VM deployment.",
    "Owned requirements, technical documentation, deployment cost analysis and live demos for the faculty guide."
  ], tech: ["Spring Boot", "Spring Cloud", "FastAPI", "PyTorch", "React 19", "JWT / OAuth2", "Redis", "Docker", "Kubernetes"]
}];

const projects = [
  { title: "MicroGuard AI", number: "01", category: "DISTRIBUTED SYSTEMS · AI", desc: "An AI-powered platform that analyzes microservice architectures, surfaces system risks and recommends practical improvements.", repo: "https://github.com/Yayati7/MicroGuardAI", live: "", tech: ["Java", "Spring Boot", "Kafka", "Mistral API", "Keycloak", "GCP"], date: "Mar ’26", visual: "visual-lime", glyph: "M" },
  { title: "MeetNest", number: "02", category: "REAL-TIME · WEBRTC", desc: "A secure video conferencing app with live video, audio, chat and screen sharing, powered by peer-to-peer WebRTC mesh and Socket.IO signaling.", repo: "https://github.com/Yayati7/MeetNest", live: "https://meetnestfrontend.onrender.com/", tech: ["WebRTC", "Socket.IO", "MERN", "Docker", "AWS EC2"], date: "Dec ’25", visual: "visual-blue", glyph: "N" },
  { title: "WanderLust", number: "03", category: "FULL STACK · GEO DATA", desc: "A travel discovery app for exploring and managing destinations, with geospatial visualizations and dynamic listing workflows.", repo: "https://github.com/Yayati7/WanderLust", live: "https://wanderlust-r0x5.onrender.com/listings", tech: ["Node.js", "Express", "MongoDB", "Mapbox", "Kafka"], date: "Jun ’25", visual: "visual-orange", glyph: "W" },
  { title: "MedCare", number: "04", category: "PRODUCT · DASHBOARDS", desc: "A responsive hospital management dashboard for tracking doctors, patients and diagnostics with dynamic filtering and reusable admin workflows.", repo: "https://github.com/Yayati7/MedCare", live: "https://med-care-db.vercel.app/", tech: ["React", "TypeScript", "shadcn/ui", "Tailwind CSS"], date: "Apr ’25", visual: "visual-violet", glyph: "C" }
];

const skills = {
  "Languages": ["C++", "C", "Java", "JavaScript"],
  "Backend & architecture": ["Spring Boot", "Spring Cloud", "Microservices", "Distributed systems", "REST APIs"],
  "Real-time & messaging": ["WebRTC", "Socket.IO", "Apache Kafka"],
  "Data": ["MongoDB", "PostgreSQL", "Redis"],
  "Cloud & delivery": ["Docker", "Docker Compose", "GitHub Actions", "AWS EC2", "GCP"],
  "Foundations": ["Authentication", "Keycloak", "Git", "OS", "Computer Networks", "DSA"]
};

const certifications = [
  { title: "Certificate of Completion (Web Dev)", issuer: "Apna College", year: "2025", link: "https://mycourse.app/HfvUmwIr8Wa0rz90C" },
  { title: "Coding Interview Preparation", issuer: "Coursera", year: "2025", link: "https://coursera.org/share/3daa7224658236bf1ee8b6e9f4112e98" },
  { title: "Data Structures", issuer: "Coursera", year: "2024", link: "https://coursera.org/share/8b4b9cc7370203cd72f4fb30a586d14a" }
];

const education = [
  { institution: "Manipal Institute of Technology, Bengaluru", degree: "B.Tech · Computer Science and Engineering (Core)", grade: "CGPA: 7.03", duration: "2023 — 2027 (expected)" },
  { institution: "Sri Venkateshwar International School", degree: "CBSE · Class XII", grade: "Aggregate: 90%", duration: "2021 — 2022" },
  { institution: "Sri Venkateshwar International School", degree: "CBSE · Class X", grade: "Aggregate: 90%", duration: "2019 — 2020" }
];

const navItems = [["about", "About"], ["experience", "Experience"], ["work", "Projects"], ["toolkit", "Tech stack"], ["journey", "Education"]];
const rise = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.2, 0.7, 0.2, 1] } } };

function Eyebrow({ children }: { children: React.ReactNode }) { return <div className="eyebrow"><span className="eyebrow-line" />{children}</div>; }
function SectionHeading({ index, title, detail }: { index: string; title: string; detail: string }) {
  return <motion.div variants={rise} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }} className="section-heading"><div><Eyebrow>0{index} / {detail}</Eyebrow><h2>{title}</h2></div><span className="heading-mark">↘</span></motion.div>;
}

export default function Index() {
  const [active, setActive] = useState("about");
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const nodes = navItems.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: "-30% 0px -55% 0px" });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const jump = () => setMenuOpen(false);
  return <div className="portfolio-shell">
    <motion.div className="reading-progress" style={{ scaleX: progressScale }} />
    <header className="site-header">
      <a className="brand" href="#about" onClick={jump} aria-label="Yayati Mann Singh, home"><span className="brand-symbol">&lt;/&gt;</span><span className="brand-name">YAYATI MANN SINGH<small>SOFTWARE ENGINEER · CSE ’27</small></span></a>
      <nav className="desktop-nav" aria-label="Main navigation">{navItems.map(([id, label]) => <a key={id} className={active === id ? "nav-link active" : "nav-link"} href={`#${id}`}>{label}</a>)}</nav>
      <a className="header-cta" href="https://www.linkedin.com/in/yayati-singh-96783736b/" target="_blank" rel="noreferrer"><span className="status-dot" /> Available for opportunities <ArrowUpRight size={15} /></a>
      <button className="menu-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
    </header>
    <AnimatePresence>{menuOpen && <motion.nav className="mobile-nav" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} aria-label="Mobile navigation">{navItems.map(([id, label]) => <a key={id} onClick={jump} href={`#${id}`}>{label}<ArrowUpRight size={17} /></a>)}</motion.nav>}</AnimatePresence>

    <main>
      <section className="hero" id="about">
        <div className="hero-grid" />
        <div className="hero-corner hero-corner-left">SOFTWARE ENGINEER<br /><span>FULL STACK · BACKEND · SYSTEMS</span></div>
        <div className="hero-corner hero-corner-right">BASED IN INDIA<br /><span>AVAILABLE FOR OPPORTUNITIES</span></div>
        <div className="hero-object-wrap" aria-hidden="true"><motion.div className="hero-graphic" initial={{ opacity: 0, scale: 0.78, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}>
          <svg className="system-wires" viewBox="0 0 520 420" fill="none"><path d="M260 210 102 104M260 210 420 92M260 210 444 312M260 210 104 328" /><path d="M102 104 420 92M104 328 444 312" /></svg>
          <div className="system-cube"><div className="cube-face cube-front"><span className="cube-brackets">&lt;/&gt;</span><small>CORE</small></div><div className="cube-face cube-right"><span>01</span><small>BUILD</small></div><div className="cube-face cube-top"><span>Y.</span></div></div>
          <div className="system-node node-api"><span className="node-signal" /><b>API GATEWAY</b><small>SPRING CLOUD</small></div><div className="system-node node-ai"><span className="node-signal" /><b>ML PIPELINE</b><small>FASTAPI · PYTORCH</small></div><div className="system-node node-ui"><span className="node-signal" /><b>CLIENT APP</b><small>REACT 19</small></div><div className="system-node node-data"><span className="node-signal" /><b>EVENT STREAM</b><small>KAFKA · REDIS</small></div>
          <span className="system-caption">A SYSTEM IS MORE THAN ITS PARTS <i>— IT’S HOW THEY CONNECT.</i></span>
        </motion.div></div>
        <div className="hero-content">
          <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.13, delayChildren: 0.12 } } }}>
            <motion.div variants={rise} className="status-pill"><span className="status-dot" /> OPEN TO SOFTWARE ENGINEERING ROLES</motion.div>
            <motion.p variants={rise} className="hero-kicker"><span className="code-accent">const</span> developer = "computer science student";</motion.p>
            <motion.h1 variants={rise} className="hero-name"><span>YAYATI</span><span>MANN SINGH<span className="name-period">.</span></span></motion.h1>
            <motion.div variants={rise} className="hero-bottom"><p className="hero-copy">CSE @ Manipal Institute of Technology. I build full-stack products, AI platforms and distributed systems that turn complex problems into working software.</p><div className="hero-actions"><a className="button button-primary" href="#work">View projects <ArrowDownRight size={17} /></a><a className="button button-quiet" href="https://www.linkedin.com/in/yayati-singh-96783736b/" target="_blank" rel="noreferrer">Contact me <ArrowUpRight size={16} /></a></div></motion.div>
          </motion.div>
        </div>
        <div className="hero-meta"><span><MapPin size={14} /> BENGALURU, INDIA</span><span><Cpu size={14} /> CSE · MIT BENGALURU · ’27</span><a href="#experience">SCROLL TO EXPLORE <ArrowDown size={13} /></a></div>
      </section>

      <div className="marquee-band" aria-label="Java, distributed systems, full-stack development, real-time applications"><div className="marquee-track">{Array.from({ length: 2 }, (_, i) => <span key={i}>JAVA & SPRING <b>///</b> DISTRIBUTED SYSTEMS <b>///</b> FULL-STACK DEVELOPMENT <b>///</b> REAL-TIME APPLICATIONS <b>///</b> BUILD · SHIP · IMPROVE <b>///</b></span>)}</div></div>

      <section id="experience" className="section experience-section"><div className="content-wrap"><SectionHeading index="01" title="Experience" detail="ENGINEERING EXPERIENCE" />
        {experience.map((exp, i) => <motion.article key={exp.company} className="experience-card" initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.7, delay: i * 0.1 }}>
          <div className="experience-top"><div className="experience-index">01<span> / 01</span></div><div className="experience-role"><span className="experience-label">INTERNSHIP · {exp.duration.toUpperCase()}</span><h3>{exp.role}<span className="at-sign"> @ </span>{exp.company}</h3><p>{exp.guide}</p></div><a className="icon-link" href={exp.certificate} target="_blank" rel="noreferrer" aria-label="View internship certificate"><ArrowUpRight /></a></div>
          <div className="experience-detail"><div className="detail-label"><Layers3 size={15} /> FEATURED PROJECT</div><h4>{exp.project}</h4><ul>{exp.points.map(point => <li key={point}>{point}</li>)}</ul><div className="tag-list">{exp.tech.map(tech => <span className="tech-tag" key={tech}>{tech}</span>)}</div></div>
        </motion.article>)}
      </div></section>

      <section id="work" className="section work-section"><div className="content-wrap"><SectionHeading index="02" title="Projects" detail="SELECTED BUILDS" /><div className="projects-grid">{projects.map((project, i) => <motion.article key={project.title} className={`project-card ${i === 0 ? "project-featured" : ""}`} initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.65, delay: i % 2 * 0.12 }}>
          <div className={`project-visual ${project.visual}`}><div className="visual-grid" /><span className="visual-index">{project.number}</span><span className="visual-glyph">{project.glyph}</span><div className="visual-caption"><span className="visual-dot" /> BUILT TO MAKE AN IMPACT</div>{project.live && <motion.a whileHover={{ scale: 1.08, rotate: 45 }} className="visual-open" href={project.live} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live demo`}><ArrowUpRight size={20} /></motion.a>}</div>
          <div className="project-info"><div className="project-meta"><span>{project.category}</span><span>{project.date}</span></div><h3>{project.title}<span className="project-arrow">↗</span></h3><p>{project.desc}</p><div className="tag-list">{project.tech.map(tech => <span className="tech-tag" key={tech}>{tech}</span>)}</div><div className="project-links"><a href={project.repo} target="_blank" rel="noreferrer"><Github size={15} /> Source code <ArrowUpRight size={13} /></a>{project.live && <a href={project.live} target="_blank" rel="noreferrer"><ExternalLink size={14} /> Live preview <ArrowUpRight size={13} /></a>}</div></div>
        </motion.article>)}</div></div></section>

      <section id="toolkit" className="section toolkit-section"><div className="content-wrap"><SectionHeading index="03" title="Tech stack" detail="LANGUAGES · FRAMEWORKS · INFRA" /><div className="toolkit-layout"><div className="toolkit-intro"><span className="toolkit-icon"><Code2 /></span><h3>Tools for<br /><em>real systems.</em></h3><p>From JVM services to React interfaces, these are the tools I use to design, build and ship reliable software.</p><div className="toolkit-foot"><Radio size={15} /> ALWAYS LEARNING · ALWAYS BUILDING</div></div><div className="skill-groups">{Object.entries(skills).map(([group, items], i) => <motion.div key={group} className="skill-group" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}><div className="skill-group-label"><span>0{i + 1}</span>{group}</div><div className="tag-list">{items.map(item => <span className="tech-tag" key={item}>{item}</span>)}</div></motion.div>)}</div></div></div></section>

      <section id="journey" className="section journey-section"><div className="content-wrap"><SectionHeading index="04" title="Education" detail="ACADEMICS & CREDENTIALS" /><div className="journey-grid"><div className="journey-column"><div className="subsection-heading"><GraduationCap size={18} /><h3>Education</h3></div>{education.map((edu, i) => <motion.div key={edu.degree} className="journey-item" initial={{ opacity: 0, x: -15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.09 }}><div className="journey-marker" /><div className="journey-item-top"><span>{edu.duration}</span><span>{edu.grade}</span></div><h4>{edu.institution}</h4><p>{edu.degree}</p></motion.div>)}</div><div className="journey-column cert-column"><div className="subsection-heading"><Award size={18} /><h3>Certifications</h3></div>{certifications.map((cert, i) => <motion.a key={cert.title} className="cert-item" href={cert.link} target="_blank" rel="noreferrer" initial={{ opacity: 0, x: 15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.09 }}><span className="cert-icon"><Award size={17} /></span><span className="cert-copy"><strong>{cert.title}</strong><small>{cert.issuer} · {cert.year}</small></span><ArrowUpRight className="cert-arrow" size={17} /></motion.a>)}</div></div></div></section>

      <section className="contact-section"><div className="contact-glow" /><div className="content-wrap contact-inner"><div className="contact-heading"><Eyebrow>05 / CONNECTION ESTABLISHED</Eyebrow><motion.h2 initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }}>Have a good<br /><span>problem to solve?</span></motion.h2><p>I’m looking for a team where I can build useful software, learn fast and take on real engineering challenges.</p></div><motion.div className="terminal-window" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.12 }}><div className="terminal-bar"><span className="terminal-lights"><i /><i /><i /></span><span><Terminal size={13} /> ~/yayati/portfolio — contact</span><span>bash</span></div><div className="terminal-body"><p><span className="term-prompt">➜</span> whoami</p><p className="term-output">Yayati Mann Singh <span>·</span> CSE @ MIT Bengaluru</p><p><span className="term-prompt">➜</span> connect --email</p><a className="term-email" href="mailto:yayatimannsingh7@gmail.com">yayatimannsingh7@gmail.com <ArrowUpRight size={14} /></a><div className="social-links"><a href="https://www.linkedin.com/in/yayati-singh-96783736b/" target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn <ArrowUpRight size={12} /></a><a href="https://github.com/Yayati7" target="_blank" rel="noreferrer"><Github size={15} /> GitHub <ArrowUpRight size={12} /></a></div><p className="terminal-ready"><span className="status-dot" /> READY FOR NEW CONNECTIONS<span className="terminal-cursor">_</span></p></div></motion.div></div></section>
    </main>
    <footer className="site-footer"><a className="brand footer-brand" href="#about"><span className="brand-symbol">&lt;/&gt;</span><span className="brand-name">YAYATI MANN SINGH<small>SOFTWARE ENGINEER · CSE ’27</small></span></a><span>© {new Date().getFullYear()} · BUILT WITH REACT & TYPESCRIPT</span><a href="#about" className="back-top">cd ~/top ↑</a></footer>
  </div>;
}
