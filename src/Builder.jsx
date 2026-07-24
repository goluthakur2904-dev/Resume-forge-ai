import React, { useMemo, useState } from "react";
import ResumePreview from "./ResumePreview";
import { Field, TextArea, AdSlot } from "./ui";
import { createId } from "./data";
import { generateSummary, resumeScore } from "./smartTools";

const tabs = ["Personal","Experience","Education","Projects","Skills"];

export default function Builder({ resume, setResume, resetResume }) {
  const [tab,setTab] = useState("Personal");
  const [role,setRole] = useState("");
  const score = useMemo(()=>resumeScore(resume),[resume]);

  const setPersonal = (key,value) => setResume(p=>({...p,personal:{...p.personal,[key]:value}}));
  const update = (section,id,key,value) => setResume(p=>({...p,[section]:p[section].map(x=>x.id===id?{...x,[key]:value}:x)}));
  const remove = (section,id) => setResume(p=>({...p,[section]:p[section].filter(x=>x.id!==id)}));
  const add = (section) => {
    const blank = {
      experience:{id:createId(),role:"",company:"",location:"",start:"",end:"",bullets:[""]},
      education:{id:createId(),degree:"",school:"",start:"",end:"",details:""},
      projects:{id:createId(),name:"",link:"",description:""}
    }[section];
    setResume(p=>({...p,[section]:[...p[section],blank]}));
  };
  const updateBullet = (id,index,value) => setResume(p=>({...p,experience:p.experience.map(x=>x.id===id?{...x,bullets:x.bullets.map((b,i)=>i===index?value:b)}:x)}));
  const addBullet = id => setResume(p=>({...p,experience:p.experience.map(x=>x.id===id?{...x,bullets:[...x.bullets,""]}:x)}));
  const removeBullet = (id,index) => setResume(p=>({...p,experience:p.experience.map(x=>x.id===id?{...x,bullets:x.bullets.filter((_,i)=>i!==index)}:x)}));

  return <main className="builder-page">
    <div className="builder-header">
      <div><span className="eyebrow">Private browser workspace</span><h1>Resume Builder</h1></div>
      <div className="builder-actions">
        <button className="btn ghost" onClick={resetResume}>Reset</button>
        <button className="btn primary" onClick={()=>window.print()}>Export PDF</button>
      </div>
    </div>

    <div className="score-card">
      <div><strong>{score.score}%</strong><span>Resume readiness</span></div>
      <div className="progress"><i style={{width:`${score.score}%`}}/></div>
      <small>{score.missing[0] || "Strong foundation. Tailor it for each job."}</small>
    </div>

    <div className="builder-grid">
      <section className="editor">
        <div className="tabs">{tabs.map(x=><button className={tab===x?"active":""} onClick={()=>setTab(x)} key={x}>{x}</button>)}</div>
        <div className="editor-body">
          {tab==="Personal" && <div className="form-section">
            <div className="form-title"><h2>Personal Details</h2><p>Use professional and accurate contact information.</p></div>
            <div className="grid two">
              {["name","title","email","phone","location","linkedin","website"].map(key=><Field key={key} label={key[0].toUpperCase()+key.slice(1)} value={resume.personal[key]} onChange={e=>setPersonal(key,e.target.value)}/>)}
            </div>
            <TextArea label="Professional Summary" rows="6" value={resume.personal.summary} onChange={e=>setPersonal("summary",e.target.value)}/>
            <div className="smart-inline">
              <Field label="Target Role" value={role} onChange={e=>setRole(e.target.value)} placeholder="e.g. React Developer"/>
              <button className="btn secondary" onClick={()=>setPersonal("summary",generateSummary(resume,role))}>Generate Summary</button>
            </div>
          </div>}

          {tab==="Experience" && <div className="form-section">
            <div className="form-title row"><div><h2>Experience</h2><p>Write achievements, not only duties.</p></div><button className="circle-btn" onClick={()=>add("experience")}>+</button></div>
            {resume.experience.map((item,index)=><div className="repeat-card" key={item.id}>
              <div className="repeat-head"><strong>Position {index+1}</strong><button onClick={()=>remove("experience",item.id)}>Delete</button></div>
              <div className="grid two">{["role","company","location","start","end"].map(key=><Field key={key} label={key[0].toUpperCase()+key.slice(1)} value={item[key]} onChange={e=>update("experience",item.id,key,e.target.value)}/>)}</div>
              <div className="bullets"><span>Achievement bullets</span>
                {item.bullets.map((b,i)=><div className="bullet-row" key={i}><textarea rows="2" value={b} onChange={e=>updateBullet(item.id,i,e.target.value)}/><button onClick={()=>removeBullet(item.id,i)}>×</button></div>)}
                <button className="text-btn" onClick={()=>addBullet(item.id)}>+ Add bullet</button>
              </div>
            </div>)}
          </div>}

          {tab==="Education" && <div className="form-section">
            <div className="form-title row"><div><h2>Education</h2><p>Add your most relevant qualifications.</p></div><button className="circle-btn" onClick={()=>add("education")}>+</button></div>
            {resume.education.map((item,index)=><div className="repeat-card" key={item.id}>
              <div className="repeat-head"><strong>Education {index+1}</strong><button onClick={()=>remove("education",item.id)}>Delete</button></div>
              <div className="grid two">{["degree","school","start","end"].map(key=><Field key={key} label={key[0].toUpperCase()+key.slice(1)} value={item[key]} onChange={e=>update("education",item.id,key,e.target.value)}/>)}</div>
              <TextArea label="Details" rows="3" value={item.details} onChange={e=>update("education",item.id,"details",e.target.value)}/>
            </div>)}
          </div>}

          {tab==="Projects" && <div className="form-section">
            <div className="form-title row"><div><h2>Projects</h2><p>Show practical proof of your skills.</p></div><button className="circle-btn" onClick={()=>add("projects")}>+</button></div>
            {resume.projects.map((item,index)=><div className="repeat-card" key={item.id}>
              <div className="repeat-head"><strong>Project {index+1}</strong><button onClick={()=>remove("projects",item.id)}>Delete</button></div>
              <div className="grid two"><Field label="Project Name" value={item.name} onChange={e=>update("projects",item.id,"name",e.target.value)}/><Field label="Link" value={item.link} onChange={e=>update("projects",item.id,"link",e.target.value)}/></div>
              <TextArea label="Description" rows="4" value={item.description} onChange={e=>update("projects",item.id,"description",e.target.value)}/>
            </div>)}
          </div>}

          {tab==="Skills" && <div className="form-section">
            <div className="form-title"><h2>Skills & Style</h2><p>Separate entries with commas.</p></div>
            <TextArea label="Skills" rows="5" value={resume.skills} onChange={e=>setResume(p=>({...p,skills:e.target.value}))}/>
            <TextArea label="Languages" rows="3" value={resume.languages} onChange={e=>setResume(p=>({...p,languages:e.target.value}))}/>
            <div className="grid two">
              <label className="field"><span>Template</span><select value={resume.template} onChange={e=>setResume(p=>({...p,template:e.target.value}))}><option value="classic">Classic</option><option value="minimal">Minimal</option><option value="modern">Modern</option></select></label>
              <label className="field"><span>Accent</span><input type="color" value={resume.accent} onChange={e=>setResume(p=>({...p,accent:e.target.value}))}/></label>
            </div>
          </div>}
        </div>
      </section>

      <aside className="preview-wrap">
        <div className="preview-top"><span>Live A4 Preview</span><small>Autosaved locally</small></div>
        <ResumePreview resume={resume}/>
        <AdSlot label="Builder Advertisement"/>
      </aside>
    </div>
  </main>;
}
