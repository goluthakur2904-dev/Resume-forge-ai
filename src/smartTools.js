const verbs = ["Built","Created","Delivered","Improved","Optimized","Automated","Led","Managed","Designed","Implemented","Increased","Reduced","Streamlined","Developed"];

export function improveBullet(text) {
  let value = text.trim().replace(/[.]+$/, "");
  if (!value) return "";
  value = value.replace(/^(worked on|responsible for|helped with|handled|did|made|tasked with)\s*/i, "");
  const verb = verbs[value.length % verbs.length];
  const hasMetric = /\d|%|₹|\$|hours?|days?|users?|clients?|projects?/i.test(value);
  return `${verb} ${value.charAt(0).toLowerCase() + value.slice(1)}${hasMetric ? "" : ", improving efficiency and delivery quality"}.`;
}

export function generateSummary(resume, roleInput) {
  const role = roleInput.trim() || resume.personal.title || "professional";
  const skills = resume.skills.split(",").map(s => s.trim()).filter(Boolean).slice(0, 4);
  const skillText = skills.length ? skills.join(", ").replace(/, ([^,]*)$/, " and $1") : "communication, problem solving and continuous learning";
  const proof = resume.experience?.[0]?.bullets?.find(Boolean);
  const proofText = proof ? ` Demonstrated impact through ${proof.replace(/[.]+$/, "").toLowerCase()}.` : "";
  return `Detail-oriented ${role} with practical strengths in ${skillText}. Focused on creating reliable, user-friendly solutions and contributing effectively across changing priorities.${proofText}`;
}

export function analyzeJobMatch(resume, jobDescription) {
  const text = JSON.stringify(resume).toLowerCase();
  const stop = new Set(["with","that","this","from","your","will","have","role","work","team","years","looking","candidate","skills","experience","required","about","their"]);
  const words = jobDescription.toLowerCase().replace(/[^a-z0-9+#.\s-]/g," ").split(/\s+/).filter(w => w.length > 3 && !stop.has(w));
  const frequency = {};
  words.forEach(w => frequency[w] = (frequency[w] || 0) + 1);
  const keywords = Object.entries(frequency).sort((a,b) => b[1]-a[1]).slice(0, 14).map(([w]) => w);
  const matched = keywords.filter(w => text.includes(w));
  const missing = keywords.filter(w => !text.includes(w));
  const base = resume.personal.summary && resume.experience.length && resume.skills ? 50 : 30;
  const score = keywords.length ? Math.min(100, base + Math.round((matched.length / keywords.length) * 50)) : 50;
  return { score, matched, missing };
}

export function resumeScore(resume) {
  let score = 0;
  const missing = [];
  const test = (ok, pts, label) => ok ? score += pts : missing.push(label);
  test(resume.personal.name.trim(), 10, "Add your full name");
  test(resume.personal.title.trim(), 8, "Add a target title");
  test(/\S+@\S+\.\S+/.test(resume.personal.email), 8, "Add a valid email");
  test(resume.personal.summary.length >= 90, 14, "Improve your summary");
  test(resume.experience.length > 0, 15, "Add work experience");
  test(resume.experience.some(x => x.bullets.length >= 2), 10, "Add at least two achievement bullets");
  test(resume.experience.some(x => x.bullets.some(b => /\d|%|₹|\$/.test(b))), 12, "Add one truthful measurable result");
  test(resume.education.length > 0, 8, "Add education");
  test(resume.skills.split(",").filter(Boolean).length >= 5, 10, "Add at least five skills");
  test(resume.projects.length > 0, 5, "Add a relevant project");
  return { score: Math.min(100, score), missing };
}
