import { FormEvent, ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, MotionValue, useScroll, useTransform } from "framer-motion";
import { certifications, education, experience, projects, skills } from "@/data";
import CodingStats from "@/components/CodingStats";
import ProjectList from "@/components/ProjectList";
import type { Detail } from "@/components/ProjectList";
import { SiCoursera } from "react-icons/si";

const EMAIL = "yayatimannsingh7@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/yayati-singh-96783736b/";
const GITHUB = "https://github.com/Yayati7";
const LEETCODE = "https://leetcode.com/u/yayati7/";

const NAV = [
  ["home", "Home"], ["experience", "Experience"], ["education", "Education"], ["projects", "Projects"],
  ["stack", "Tech stack"], ["coding", "Coding"], ["certifications", "Certs"], ["contact", "Contact"],
];
const EASE = [0.16, 1, 0.3, 1] as const;
const TICKER = ["Java", "Spring Boot", "Spring Cloud", "Kafka", "Redis", "FastAPI", "PyTorch", "React", "Angular", "TypeScript", "Python", "Node.js", "MongoDB", "PostgreSQL", "Docker", "Nginx", "Grafana", "AWS", "GCP", "WebRTC"];
const SNIPPETS = ["@SpringBootApplication", "docker compose up --build", "kafka.send(\"events\", payload)", "// TODO: add the retry", "GET /actuator/health → 200"];
const STATEMENTS = [
  "I draw the architecture first, then make the code live up to it.",
  "Microservices that find each other, events that don't get lost, and AI that can explain its answer.",
  "“Works on my machine” is why I ship the container.",
];

const LOGOS: Record<string, string> = { "Apna College": "/logos/apna-college.png", Softway: "/logos/softway.png" };

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
const ext = { target: "_blank", rel: "noreferrer" };

function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8, delay, ease: EASE }}>
      {children}
    </motion.div>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="section">
      <div className="heading">
        <Reveal><h2>{title}</h2></Reveal>
        <motion.span className="rule" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.2, ease: EASE }} />
      </div>
      {children}
    </section>
  );
}

function SideNav({ active }: { active: string }) {
  return (
    <nav className="side-nav" aria-label="Sections">
      {NAV.map(([id, label]) => (
        <button key={id} className={active === id ? "on" : ""} onClick={() => go(id)} aria-current={active === id ? "true" : undefined}>
          <span>{label}</span><i />
        </button>
      ))}
    </nav>
  );
}

function Clock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t); }, []);
  return <span>{now.toLocaleTimeString("en-GB")}</span>;
}

function Hero() {
  // The hero stays pinned while the black slide rises over it, so its text fades with raw scroll distance.
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, v => -60 * Math.min(1, v / window.innerHeight));
  const opacity = useTransform(scrollY, v => 1 - Math.min(1, v / (window.innerHeight * 0.75)));
  const fade = (delay: number) => ({ initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } });

  return (
    <div className="hero">
      {SNIPPETS.map((s, i) => <span key={s} className={`snippet snippet-${i}`} aria-hidden="true">{s}</span>)}
      <motion.div className="hero-inner" style={{ y, opacity }}>
        <div className="manifesto">
          {["i design the boxes, and the arrows between them.", "small services, clear contracts, logs that tell the truth.", "if i can't explain it, it isn't done."]
            .map((line, i) => <motion.p key={line} {...fade(0.2 + i * 0.25)}>{line}</motion.p>)}
        </div>
        <motion.div className="hero-meta" {...fade(0.5)}><span>Yayati Mann Singh — Portfolio</span><Clock /></motion.div>
        <h1 aria-label="Yayati Mann Singh">
          <span className="first" aria-hidden="true">
            {"YAYATI".split("").map((c, i) => (
              <motion.span key={i} initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -12, transition: { duration: 0.2 } }} transition={{ duration: 0.9, delay: 0.45 + i * 0.07, ease: EASE }}>{c}</motion.span>
            ))}
          </span>
          <motion.span className="last" aria-hidden="true" {...fade(1)}>MANN SINGH</motion.span>
        </h1>
        <motion.div className="tags" {...fade(1.15)}>
          {["Full-stack", "Distributed systems", "CSE @ MIT Bengaluru ’27"].map(t => <span key={t}>{t}</span>)}
        </motion.div>
        <motion.blockquote {...fade(1.3)}>Code. Services. Systems.<br />From diagram to deployment.<br />Build, ship, improve.</motion.blockquote>
        <motion.div className="hero-links" {...fade(1.45)}>
          {["projects", "experience", "certifications", "contact"].map(id => <button key={id} onClick={() => go(id)}>{id}</button>)}
          <a href={GITHUB} {...ext}>github</a>
          <a href={LINKEDIN} {...ext}>linkedin</a>
        </motion.div>
      </motion.div>
      <span className="scroll-hint" aria-hidden="true">Scroll ↓</span>
    </div>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0, 1]);
  return <><motion.span style={{ opacity }}>{children}</motion.span>{" "}</>;
}

// Slide 2: a black sheet that scrolls up over the pinned hero, then carries on up to reveal Experience.
function Statement() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.55", "end end"] });
  const words = useTransform(scrollYProgress, [0, 0.8], [0, 1]);
  const total = STATEMENTS.join(" ").split(" ").length;
  let n = 0;
  return (
    <div className="night">
      <div className="statement" ref={ref}>
        <div className="statement-pin">
          {STATEMENTS.map((line, i) => (
            <p key={line} className={`s${i}`}>
              {line.split(" ").map((word, j) => {
                const start = n++ / total;
                return <Word key={j} progress={words} range={[start, Math.min(1, start + 3 / total)]}>{word}</Word>;
              })}
            </p>
          ))}
          <small>(yes, with a README.)</small>
        </div>
      </div>
      <div className="ticker" aria-hidden="true">
        <div>{[0, 1].map(i => <span key={i}>{TICKER.join("  ·  ")}  ·  </span>)}</div>
      </div>
    </div>
  );
}

// Full-screen detail view. It is its own scroll container, so wheel and two-finger scrolling work.
function DetailView({ detail, onClose }: { detail: Detail; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.documentElement.style.overflow = "hidden";
    ref.current?.focus({ preventScroll: true });
    window.addEventListener("keydown", key);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", key);
      previous?.focus({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <motion.div className="detail" ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={detail.title}
      initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ duration: 0.6, ease: EASE }}>
      <div className="detail-inner">
        <div className="detail-bar">
          <button className="btn" onClick={onClose}>← Back</button>
          <div>{detail.links.map(l => <a key={l.label} className="btn" href={l.href} {...ext}>↗ {l.label}</a>)}</div>
        </div>
        <Reveal delay={0.2}>
          <p className="label">{detail.meta}</p>
          <h3>{detail.title}</h3>
          <p className="summary">{detail.summary}</p>
        </Reveal>
        {detail.points && (
          <Reveal delay={0.3}>
            <p className="label">Key highlights</p>
            <ul>{detail.points.map(p => <li key={p}>{p}</li>)}</ul>
          </Reveal>
        )}
        <Reveal delay={0.4}>
          <p className="label">Tech stack</p>
          <div className="tags">{detail.tech.map(t => <span key={t}>{t}</span>)}</div>
        </Reveal>
      </div>
    </motion.div>
  );
}

function Contact() {
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(String(f.get("subject")))}&body=${encodeURIComponent(body)}`;
  };
  return (
    <Section id="contact" title="Let's talk">
      <div className="contact">
        <Reveal className="contact-list">
          {[["Email", EMAIL, `mailto:${EMAIL}`], ["LinkedIn", "yayati-singh", LINKEDIN], ["GitHub", "github.com/Yayati7", GITHUB], ["LeetCode", "leetcode.com/u/yayati7", LEETCODE]]
            .map(([k, v, href]) => <a key={k} href={href} {...ext}><b>{k}:</b>{v}</a>)}
        </Reveal>
        <Reveal delay={0.15}>
          <form onSubmit={send}>
            <p className="label">Send a message</p>
            <input name="name" placeholder="your name" aria-label="Your name" required />
            <input name="email" type="email" placeholder="your email" aria-label="Your email" required />
            <input name="subject" placeholder="subject" aria-label="Subject" required />
            <textarea name="message" placeholder="your message" aria-label="Your message" rows={3} required />
            <button className="btn" type="submit">Send message →</button>
          </form>
        </Reveal>
      </div>
      <footer>
        <p>Designing systems. Shipping them.</p>
        <p>© {new Date().getFullYear()} Yayati Mann Singh. All rights reserved.</p>
      </footer>
    </Section>
  );
}

export default function Index() {
  const [active, setActive] = useState("home");
  const [detail, setDetail] = useState<Detail | null>(null);
  const [showAll, setShowAll] = useState(false);
  const close = useCallback(() => setDetail(null), []);

  useEffect(() => {
    const onScroll = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = NAV.filter(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= window.innerHeight * 0.45);
      setActive(atEnd ? "contact" : passed[passed.length - 1]?.[0] ?? "home");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <SideNav active={active} />
      <main>
        <section id="home">
          <Hero />
          <Statement />
        </section>

        <Section id="experience" title="Experience">
          <div className="timeline">
            {experience.map(e => (
              <Reveal key={e.company}>
                <button className="entry" onClick={() => setDetail({
                  meta: `${e.duration} · ${e.guide}`, title: `${e.role} — ${e.company}`, summary: e.project,
                  points: e.points, tech: e.tech, links: [{ label: "Certificate", href: e.certificate }],
                })}>
                  <span className="entry-top"><em>2026</em>{e.duration}</span>
                  <strong>{e.role} — {e.company}</strong>
                  <span className="entry-body">{e.points[0]}</span>
                  <span className="more">View details →</span>
                </button>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="education" title="Education">
          {education.map((e, i) => (
            <Reveal key={e.degree} delay={i * 0.1}>
              <div className="school">
                <em>{e.duration.replace(" (expected)", "")}</em>
                <div><strong>{e.degree}</strong><p>{e.institution} · {e.grade}</p></div>
              </div>
            </Reveal>
          ))}
        </Section>

        <Section id="projects" title="Projects">
          <ProjectList items={showAll ? projects : projects.slice(0, 2)} onOpen={setDetail} />
          <button className="btn view-all" onClick={() => { if (showAll) go("projects"); setShowAll(!showAll); }}>
            {showAll ? "Show less ↑" : `View more — ${projects.length - 2} more ↓`}
          </button>
        </Section>

        <Section id="stack" title="Tech stack">
          {Object.entries(skills).map(([group, items], i) => (
            <Reveal key={group} delay={i * 0.06}>
              <div className="skill"><strong>{group}</strong><p>{items.join(", ")}.</p></div>
            </Reveal>
          ))}
        </Section>

        <Section id="coding" title="Coding">
          <CodingStats />
        </Section>

        <Section id="certifications" title="Certifications & wins">
          <div className="certs">
            {certifications.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <a href={c.link} {...ext}>
                  <i>
                    {c.issuer === "Coursera"
                      ? <SiCoursera className="coursera" aria-hidden="true" />
                      : <img src={LOGOS[c.issuer]} alt="" />}
                  </i>
                  <span><small>{c.issuer} · {c.year}</small><strong>{c.title}</strong><small>{c.status}</small></span>
                </a>
              </Reveal>
            ))}
          </div>
        </Section>

        <Contact />
      </main>
      <AnimatePresence>{detail && <DetailView detail={detail} onClose={close} />}</AnimatePresence>
    </>
  );
}
