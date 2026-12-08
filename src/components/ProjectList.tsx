import { MouseEvent, useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { projects } from "@/data";

export type Detail = {
  meta: string; title: string; summary: string; points?: string[]; tech: string[];
  links: { label: string; href: string }[];
};

type Props = { items: typeof projects; onOpen: (detail: Detail) => void };

// One row is "current" at a time: whichever the reader last scrolled to or pointed at.
export default function ProjectList({ items, onOpen }: Props) {
  const list = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(-1);

  const fromScroll = useCallback(() => {
    const line = window.innerHeight * 0.55;
    const rows = Array.from(list.current?.querySelectorAll("article") ?? []);
    const index = rows.findIndex(r => r.getBoundingClientRect().top <= line && r.getBoundingClientRect().bottom > line);
    // Past the last row, keep the sheet's exit direction pointing up.
    const passed = rows.length > 0 && rows[rows.length - 1].getBoundingClientRect().bottom <= line;
    setCurrent(passed ? rows.length : index);
  }, []);

  useEffect(() => {
    fromScroll();
    window.addEventListener("scroll", fromScroll, { passive: true });
    return () => window.removeEventListener("scroll", fromScroll);
  }, [fromScroll, items.length]);

  // Ignore the synthetic moves some browsers fire while the page scrolls under a still cursor.
  const point = (e: MouseEvent, i: number) => { if (e.movementX || e.movementY) setCurrent(i); };

  return (
    <div ref={list} onMouseLeave={fromScroll}>
      {items.map((p, i) => {
        const links = [{ label: "GitHub", href: p.repo }, ...(p.live ? [{ label: "Live demo", href: p.live }] : [])];
        const open = () => onOpen({ meta: `${p.category} · ${p.date}`, title: p.title, summary: p.desc, points: p.points, tech: p.tech, links });
        return (
          <motion.article key={p.title} className={`project${i === current ? " current" : ""}${i < current ? " above" : ""}`}
            onClick={open} onMouseMove={e => point(e, i)} onFocus={() => setCurrent(i)}
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.6 }}>
            <div className="project-body">
              <div className="project-head">
                <h3>{p.title}</h3>
                <button className="more" onClick={e => { e.stopPropagation(); open(); }}>View details →</button>
              </div>
              <p>{p.desc}</p>
              <div className="project-links">
                {links.map(l => <a key={l.label} className="btn" href={l.href} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}>↗ {l.label}</a>)}
              </div>
              <p className="project-tech">{p.tech.join(", ")}</p>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
