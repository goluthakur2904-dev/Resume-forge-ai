import React, { useEffect, useState } from "react";
import { Logo, SectionTitle, AdSlot } from "./ui";
import Builder from "./Builder";
import AITools from "./AITools";
import { initialResume, guides } from "./data";

const cloneInitial = () => JSON.parse(JSON.stringify(initialResume));

function useRoute() {
  const [route,setRoute]=useState(location.hash.slice(1)||"home");
  useEffect(()=>{const fn=()=>setRoute(location.hash.slice(1)||"home");addEventListener("hashchange",fn);return()=>removeEventListener("hashchange",fn)},[]);
  return route;
}

function Navbar() {
  const [open,setOpen]=useState(false);
  const links=[["home","Home"],["builder","Builder"],["ai-tools","AI Tools"],["guides","Guides"],["about","About"],["contact","Contact"]];
  return <header className="site-header"><nav className="nav container"><Logo/>
    <div className={`nav-links ${open?"open":""}`}>{links.map(([a,b])=><a key={a} href={`#${a}`} onClick={()=>setOpen(false)}>{b}</a>)}<a className="nav-cta" href="#builder" onClick={()=>setOpen(false)}>Build Free</a></div>
    <button className="menu-btn" onClick={()=>setOpen(!open)}>{open?"×":"☰"}</button>
  </nav></header>
}

function Home() {
  return <main>
    <section className="hero container">
      <div className="hero-copy">
        <span className="hero-badge">Free • Private • ATS Friendly</span>
        <h1>Build a resume that<br/><em>deserves attention.</em></h1>
        <p>Create a professional resume, improve your writing with smart AI tools and export a clean PDF — without signup or backend.</p>
        <div className="hero-actions"><a className="btn primary" href="#builder">Start Building</a><a className="btn ghost" href="#ai-tools">Explore AI Tools</a></div>
        <div className="trust"><span>✓ No signup</span><span>✓ Local autosave</span><span>✓ Free PDF</span></div>
      </div>
      <div className="hero-art">
        <div className="orbit one"/><div className="orbit two"/>
        <div className="hero-card">
          <div className="hero-card-top"><span>AS</span><div><b>Aarav Sharma</b><small>Frontend Developer</small></div></div>
          <div className="line lg"/><div className="line"/><div className="line sm"/>
          <h4>EXPERIENCE</h4><div className="line"/><div className="line"/><div className="line sm"/>
          <h4>SKILLS</h4><div className="mini-tags"><i/><i/><i/><i/></div>
        </div>
        <div className="floating-card fc1"><b>92%</b><span>Resume Readiness</span></div>
        <div className="floating-card fc2"><b>AI</b><span>Smart Writing Tools</span></div>
      </div>
    </section>

    <div className="container"><AdSlot label="Homepage Advertisement"/></div>

    <section className="section container">
      <SectionTitle eyebrow="Built for real applications" title="Everything you need, nothing you do not" text="Fast on phones, easy for first-time users and clean enough for serious job applications."/>
      <div className="feature-grid">
        {[["01","Readable ATS templates","Clean headings, standard sections and text-first formatting."],["02","Separate AI tools page","Summary generation, bullet improvement and ATS keyword matching."],["03","Live A4 preview","Large readable text and accurate print-friendly spacing."],["04","Local privacy","Your resume data stays inside your browser."],["05","Free PDF export","Save a selectable, ATS-readable PDF from the browser."],["06","Resume readiness score","Catch missing details before applying."]].map(([n,t,d])=><article className="feature-card" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}
      </div>
    </section>

    <section className="section dark-band"><div className="container steps">
      <article><span>01</span><h3>Add your information</h3><p>Enter personal details, experience, education, projects and skills.</p></article>
      <article><span>02</span><h3>Improve the writing</h3><p>Use private smart tools to strengthen summaries and achievements.</p></article>
      <article><span>03</span><h3>Export and apply</h3><p>Review the A4 preview and save a professional PDF.</p></article>
    </div></section>

    <section className="section container">
      <div className="privacy-box"><div className="privacy-icon">🔒</div><div><span className="eyebrow">Privacy first</span><h2>Your resume stays on your device.</h2><p>No account, no database and no private API key. Resume data is stored locally in your browser until you reset it.</p></div><a className="btn ghost" href="#privacy">Privacy Policy</a></div>
    </section>
  </main>
}

function Guides() {
  return <main className="content-page container"><SectionTitle eyebrow="Resume Learning Center" title="Practical guides for better applications" text="Original guidance you can use while building and improving your resume."/>
    <AdSlot label="Guides Advertisement"/>
    <div className="guide-grid">{guides.map(g=><article className="guide-card" key={g.title}><h2>{g.title}</h2><p>{g.text}</p><ul>{g.points.map(p=><li key={p}>{p}</li>)}</ul></article>)}</div>
  </main>
}

function Legal({type}) {
  const content = type==="privacy"
  ? <><p><strong>Last updated: July 24, 2026</strong></p><h2>Resume data</h2><p>Resume information is stored locally in your browser using localStorage. This version does not send resume content to a server.</p><h2>Advertising and analytics</h2><p>This website may use Google AdSense and analytics after activation. Update this page with the exact services you enable and add consent controls where required.</p><h2>Your choices</h2><p>You can clear saved resume data using the Reset button or by clearing browser site data.</p></>
  : <><p><strong>Last updated: July 24, 2026</strong></p><p>Resume-Forge is provided as a free self-service resume writing and formatting tool. You are responsible for reviewing all content for accuracy.</p><h2>No employment guarantee</h2><p>Use of this website does not guarantee interviews, ATS acceptance or job offers.</p><h2>Acceptable use</h2><p>Do not use the tool to misrepresent qualifications, employment history or achievements.</p></>;
  return <main className="content-page narrow container"><SectionTitle eyebrow="Legal" title={type==="privacy"?"Privacy Policy":"Terms of Use"}/><article className="prose">{content}</article></main>
}

function About() {
  return <main className="content-page narrow container"><SectionTitle eyebrow="About Resume-Forge" title="A lightweight resume workspace for everyone"/><article className="prose"><p>Resume-Forge helps users create professional ATS-friendly resumes without requiring an account, subscription or backend.</p><p>The project focuses on readable design, local privacy, useful guidance and fast performance across desktop and mobile devices.</p><h2>Important AI note</h2><p>The smart writing tools in this static version use local text rules and keyword analysis. A secure cloud generative-AI service would require a backend or protected serverless proxy so that private API keys are not exposed.</p></article></main>
}

function Contact() {
  const [status, setStatus] = useState("idle");

  const encode = (data) =>
    Object.keys(data)
      .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
      .join("&");

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("sending");
    const form = event.currentTarget;
    const formData = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({ "form-name": "resume-forge-contact", ...formData }),
      });

      if (!response.ok) throw new Error("Submission failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return <main className="content-page container contact-page">
    <SectionTitle eyebrow="Contact Resume-Forge" title="How can we help?" text="Report a problem, share feedback or ask a question about the resume builder. We read every genuine message."/>

    <div className="contact-layout">
      <section className="contact-form-card">
        <div className="contact-card-head">
          <span>Send a message</span>
          <h2>Tell us what you need</h2>
          <p>Please include enough detail so we can understand the issue clearly.</p>
        </div>

        <form name="resume-forge-contact" method="POST" data-netlify="true" onSubmit={handleSubmit}>
          <input type="hidden" name="form-name" value="resume-forge-contact"/>
          <div className="grid two">
            <label className="field"><span>Your name</span><input name="name" type="text" autoComplete="name" placeholder="Enter your name" required/></label>
            <label className="field"><span>Email address</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" required/></label>
          </div>
          <label className="field"><span>Subject</span><select name="subject" defaultValue="" required><option value="" disabled>Select a topic</option><option>Technical issue</option><option>Resume builder feedback</option><option>Privacy question</option><option>Advertising or partnership</option><option>Other</option></select></label>
          <label className="field"><span>Message</span><textarea name="message" rows="7" minLength="20" placeholder="Describe your question or issue..." required/></label>
          <label className="consent-check"><input type="checkbox" name="consent" required/><span>I agree that my details may be used only to respond to this message.</span></label>
          <button className="btn primary contact-submit" type="submit" disabled={status==="sending"}>{status==="sending"?"Sending...":"Send Message"}</button>
          {status==="success" && <p className="form-notice success" role="status">Thank you. Your message has been submitted successfully.</p>}
          {status==="error" && <p className="form-notice error" role="alert">The message could not be sent. Please check your connection and try again.</p>}
        </form>
      </section>

      <aside className="contact-side">
        <article className="contact-info-card"><span className="contact-icon">?</span><div><h3>Product support</h3><p>Use the form for builder errors, PDF issues or questions about the AI tools.</p></div></article>
        <article className="contact-info-card"><span className="contact-icon">✦</span><div><h3>Feedback and ideas</h3><p>Tell us which feature, template or guide would make Resume-Forge more useful.</p></div></article>
        <article className="contact-info-card"><span className="contact-icon">⌁</span><div><h3>Privacy questions</h3><p>Resume data remains in your browser. Contact us for questions about website forms, cookies or advertising.</p></div></article>
        <div className="response-note"><strong>Typical response time</strong><p>We aim to review genuine messages within 2–3 business days.</p></div>
      </aside>
    </div>

    <section className="contact-faq">
      <div><span className="eyebrow">Before you message</span><h2>Frequently asked questions</h2></div>
      <div className="faq-grid">
        <article><h3>Is Resume-Forge free?</h3><p>Yes. The current resume builder, local smart tools and browser PDF export are free to use.</p></article>
        <article><h3>Where is my resume stored?</h3><p>Your resume content is saved locally in your browser and is not sent through this contact form.</p></article>
        <article><h3>Can you guarantee a job?</h3><p>No. Resume-Forge helps with writing and formatting, but interviews and job offers depend on the employer.</p></article>
        <article><h3>Should I send private documents?</h3><p>No. Do not include passwords, government IDs, financial details or complete confidential documents.</p></article>
      </div>
    </section>
  </main>
}

function Footer() {
  return <footer className="footer"><div className="container footer-grid"><div><Logo/><p>Free, private and lightweight resume building.</p></div><div><strong>Product</strong><a href="#builder">Builder</a><a href="#ai-tools">AI Tools</a></div><div><strong>Resources</strong><a href="#guides">Guides</a><a href="#about">About</a><a href="#contact">Contact</a></div><div><strong>Legal</strong><a href="#privacy">Privacy</a><a href="#terms">Terms</a></div></div><div className="container copyright">© 2026 Resume-Forge. Review all suggestions before using them.</div></footer>
}

export default function App() {
  const route=useRoute();
  const [resume,setResume]=useState(()=>{try{return JSON.parse(localStorage.getItem("resume-forge-data"))||cloneInitial()}catch{return cloneInitial()}});
  useEffect(() => {
    localStorage.setItem("resume-forge-data", JSON.stringify(resume));
  }, [resume]);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [route]);
  const resetResume=()=>{if(confirm("Reset all resume data on this device?"))setResume(cloneInitial())};
  const pages={home:<Home/>,builder:<Builder resume={resume} setResume={setResume} resetResume={resetResume}/>,
    "ai-tools":<AITools resume={resume} setResume={setResume}/>,guides:<Guides/>,about:<About/>,
    privacy:<Legal type="privacy"/>,terms:<Legal type="terms"/>,contact:<Contact/>};
  return <><Navbar/>{pages[route]||<Home/>}<Footer/></>
}
