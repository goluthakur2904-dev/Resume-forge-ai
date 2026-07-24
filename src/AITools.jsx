import React, { useState } from "react";
import { SectionTitle, TextArea, Field } from "./ui";
import { improveBullet, generateSummary, analyzeJobMatch } from "./smartTools";

export default function AITools({ resume, setResume }) {
  const [bullet,setBullet]=useState("");
  const [bulletResult,setBulletResult]=useState("");
  const [role,setRole]=useState("");
  const [summary,setSummary]=useState("");
  const [job,setJob]=useState("");
  const [analysis,setAnalysis]=useState(null);

  const copy = text => navigator.clipboard?.writeText(text);

  return <main className="content-page container ai-page">
    <SectionTitle eyebrow="Resume Intelligence" title="AI Tools for stronger applications" text="Fast, private writing assistance that runs in your browser. Your resume is not uploaded to a server."/>
    <div className="ai-hero-strip"><div><span className="pulse-dot"/><strong>Local AI Mode</strong></div><p>No account, no API key and no private resume upload.</p></div>

    <div className="ai-grid">
      <article className="ai-card featured">
        <div className="ai-card-head"><span>01</span><div><h2>Professional Summary Generator</h2><p>Create a focused summary using your resume details.</p></div></div>
        <Field label="Target role" value={role} onChange={e=>setRole(e.target.value)} placeholder="e.g. Frontend Developer"/>
        <button className="btn primary" onClick={()=>setSummary(generateSummary(resume,role))}>Generate Summary</button>
        {summary && <div className="result"><strong>Generated Summary</strong><p>{summary}</p><div><button className="text-btn" onClick={()=>copy(summary)}>Copy</button><button className="text-btn" onClick={()=>setResume(p=>({...p,personal:{...p.personal,summary}}))}>Use in Resume</button></div></div>}
      </article>

      <article className="ai-card">
        <div className="ai-card-head"><span>02</span><div><h2>Achievement Bullet Improver</h2><p>Turn a basic duty into a sharper action-focused bullet.</p></div></div>
        <TextArea label="Draft bullet" rows="5" value={bullet} onChange={e=>setBullet(e.target.value)} placeholder="e.g. worked on customer support and solved issues"/>
        <button className="btn secondary" onClick={()=>setBulletResult(improveBullet(bullet))}>Improve Bullet</button>
        {bulletResult && <div className="result"><strong>Suggested Bullet</strong><p>{bulletResult}</p><button className="text-btn" onClick={()=>copy(bulletResult)}>Copy result</button></div>}
      </article>

      <article className="ai-card wide">
        <div className="ai-card-head"><span>03</span><div><h2>ATS Keyword Match Analyzer</h2><p>Compare your resume with a job description and review possible keyword gaps.</p></div></div>
        <TextArea label="Paste job description" rows="8" value={job} onChange={e=>setJob(e.target.value)}/>
        <button className="btn secondary" onClick={()=>setAnalysis(analyzeJobMatch(resume,job))}>Analyze Match</button>
        {analysis && <div className="ats-result">
          <div className="score-orb"><strong>{analysis.score}</strong><span>/100</span></div>
          <div><h3>Matched Keywords</h3><div className="chips">{analysis.matched.map(x=><span key={x}>{x}</span>)}</div></div>
          <div><h3>Possible Missing Keywords</h3><div className="chips warn">{analysis.missing.map(x=><span key={x}>{x}</span>)}</div><small>Add only skills that genuinely match your experience.</small></div>
        </div>}
      </article>
    </div>
  </main>;
}
