import React from "react";

const list = (value) => value.split(",").map(x => x.trim()).filter(Boolean);

function Section({ title, children }) {
  return <section className="resume-section"><h3>{title}</h3>{children}</section>;
}

export default function ResumePreview({ resume }) {
  const { personal, experience, education, projects, skills, languages, template, accent } = resume;
  return (
    <article id="resume-paper" className={`resume-paper ${template}`} style={{"--resume-accent":accent}}>
      <header className="resume-header">
        <div>
          <h1>{personal.name || "Your Name"}</h1>
          <h2>{personal.title || "Professional Title"}</h2>
        </div>
        <div className="resume-contact">
          {[personal.email, personal.phone, personal.location, personal.linkedin, personal.website].filter(Boolean).map(x => <span key={x}>{x}</span>)}
        </div>
      </header>

      {personal.summary && <Section title="Professional Summary"><p>{personal.summary}</p></Section>}

      {experience.length > 0 && <Section title="Experience">
        {experience.map(item => <div className="resume-entry" key={item.id}>
          <div className="entry-head">
            <div><h4>{item.role || "Job Title"}</h4><strong>{item.company}{item.location ? ` · ${item.location}` : ""}</strong></div>
            <time>{item.start}{item.end ? ` — ${item.end}` : ""}</time>
          </div>
          <ul>{item.bullets.filter(Boolean).map((b,i)=><li key={i}>{b}</li>)}</ul>
        </div>)}
      </Section>}

      {projects.length > 0 && <Section title="Projects">
        {projects.map(item => <div className="resume-entry compact" key={item.id}>
          <div className="entry-head"><h4>{item.name || "Project Name"}</h4><span>{item.link}</span></div>
          <p>{item.description}</p>
        </div>)}
      </Section>}

      {education.length > 0 && <Section title="Education">
        {education.map(item => <div className="resume-entry compact" key={item.id}>
          <div className="entry-head"><div><h4>{item.degree || "Degree"}</h4><strong>{item.school}</strong></div><time>{item.start}{item.end ? ` — ${item.end}` : ""}</time></div>
          {item.details && <p>{item.details}</p>}
        </div>)}
      </Section>}

      <div className="resume-columns">
        {skills && <Section title="Skills"><p>{list(skills).join(" • ")}</p></Section>}
        {languages && <Section title="Languages"><p>{languages}</p></Section>}
      </div>
    </article>
  );
}
