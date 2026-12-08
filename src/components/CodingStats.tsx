import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";

// Snapshot shown until (or unless) the live APIs answer. Taken 8 Dec 2026.
const LEETCODE = { all: 231, easy: 54, medium: 138, hard: 39, ranking: 748202, totals: { easy: 979, medium: 2160, hard: 998 } };
const GITHUB = { repos: 14, commits: 295, languages: ["JavaScript", "TypeScript", "Python", "Java", "C#"] };

const json = async (url: string, init?: RequestInit) => {
  const res = await fetch(url, init);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return res.json();
};

async function fetchLeetCode() {
  const { data } = await json("/api/leetcode", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: "query($u:String!){matchedUser(username:$u){profile{ranking} submitStatsGlobal{acSubmissionNum{difficulty count}}} allQuestionsCount{difficulty count}}",
      variables: { u: "yayati7" },
    }),
  });
  const solved = (d: string) => data.matchedUser.submitStatsGlobal.acSubmissionNum.find((x: { difficulty: string }) => x.difficulty === d).count;
  const total = (d: string) => data.allQuestionsCount.find((x: { difficulty: string }) => x.difficulty === d).count;
  return {
    all: solved("All"), easy: solved("Easy"), medium: solved("Medium"), hard: solved("Hard"),
    ranking: data.matchedUser.profile.ranking as number,
    totals: { easy: total("Easy"), medium: total("Medium"), hard: total("Hard") },
  };
}

async function fetchGitHub() {
  const [user, repos, commits] = await Promise.all([
    json("https://api.github.com/users/Yayati7"),
    json("https://api.github.com/users/Yayati7/repos?per_page=100"),
    json("https://api.github.com/search/commits?q=author:Yayati7&per_page=1"),
  ]);
  const counts: Record<string, number> = {};
  repos.forEach((r: { language: string | null }) => { if (r.language) counts[r.language] = (counts[r.language] ?? 0) + 1; });
  return { repos: user.public_repos as number, commits: commits.total_count as number, languages: Object.keys(counts).sort((a, b) => counts[b] - counts[a]) };
}

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  useEffect(() => {
    if (!seen) return;
    const controls = animate(0, to, { duration: 1.4, ease: "easeOut", onUpdate: v => { if (ref.current) ref.current.textContent = String(Math.round(v)); } });
    return () => controls.stop();
  }, [seen, to]);
  return <span ref={ref}>0</span>;
}

function Ring({ label, value, total, color }: { label: string; value: number; total: number; color: string }) {
  return (
    <div className="gauge">
      <svg viewBox="0 0 80 80">
        <circle cx="40" cy="40" r="36" />
        <motion.circle cx="40" cy="40" r="36" style={{ stroke: color }} initial={{ pathLength: 0 }}
          whileInView={{ pathLength: value / total }} viewport={{ once: true }} transition={{ duration: 1.4, ease: "easeOut" }} />
      </svg>
      <b><Count to={value} /></b>
      <small style={{ color }}>{label}</small>
    </div>
  );
}

export default function CodingStats() {
  const [lc, setLc] = useState(LEETCODE);
  const [gh, setGh] = useState(GITHUB);
  useEffect(() => {
    fetchLeetCode().then(setLc).catch(e => console.warn("LeetCode: showing snapshot.", e));
    fetchGitHub().then(setGh).catch(e => console.warn("GitHub: showing snapshot.", e));
  }, []);

  return (
    <>
      <div className="stats-head"><p className="label">LeetCode</p><a className="btn" href="https://leetcode.com/u/yayati7/" target="_blank" rel="noreferrer">↗ @yayati7</a></div>
      <div className="leetcode">
        <div>
          <strong><Count to={lc.all} /></strong>
          <p className="label">Problems solved</p>
          <p className="label">Contest rating 1800+</p>
          <p className="label">Global rank #{lc.ranking.toLocaleString("en-IN")}</p>
        </div>
        <div className="rings">
          <Ring label="Easy" value={lc.easy} total={lc.totals.easy} color="#22a35a" />
          <Ring label="Medium" value={lc.medium} total={lc.totals.medium} color="#d98a0b" />
          <Ring label="Hard" value={lc.hard} total={lc.totals.hard} color="#d6403b" />
        </div>
      </div>

      <div className="stats-head"><p className="label">GitHub</p><a className="btn" href="https://github.com/Yayati7" target="_blank" rel="noreferrer">↗ @Yayati7</a></div>
      <div className="gh">
        {([["Repositories", gh.repos], ["Commits", gh.commits], ["Languages", gh.languages.length]] as const).map(([k, v]) => (
          <div key={k}><strong><Count to={v} /></strong><span className="label">{k}</span></div>
        ))}
      </div>
      <div className="tags">{gh.languages.map(l => <span key={l}>{l}</span>)}</div>
    </>
  );
}
