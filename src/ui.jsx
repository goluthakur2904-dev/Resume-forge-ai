import React from "react";

export function Logo() {
  return <a className="logo" href="#home"><span className="logo-mark">RF</span><span>Resume-<b>Forge</b></span></a>;
}
export function Field({ label, ...props }) {
  return <label className="field"><span>{label}</span><input {...props}/></label>;
}
export function TextArea({ label, ...props }) {
  return <label className="field"><span>{label}</span><textarea {...props}/></label>;
}
export function SectionTitle({ eyebrow, title, text }) {
  return <div className="section-title">{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h2>{title}</h2>{text && <p>{text}</p>}</div>;
}
export function AdSlot({ label="Advertisement" }) {
  return <div className="ad-slot"><span>{label}</span><small>Add your AdSense unit here after approval</small></div>;
}
