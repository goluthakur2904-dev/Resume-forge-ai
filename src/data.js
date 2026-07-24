export const createId = () => crypto.randomUUID();

export const initialResume = {
  personal: {
    name: "Aarav Sharma",
    title: "Frontend Developer",
    email: "aarav@example.com",
    phone: "+91 98765 43210",
    location: "New Delhi, India",
    linkedin: "linkedin.com/in/aaravsharma",
    website: "aaravsharma.dev",
    summary: "Frontend developer with hands-on experience building responsive, accessible and performance-focused web interfaces using React, JavaScript, HTML and CSS."
  },
  experience: [{
    id: createId(),
    role: "Frontend Developer",
    company: "Northstar Digital",
    location: "Remote",
    start: "Jan 2024",
    end: "Present",
    bullets: [
      "Built reusable React components that reduced page development time by 30%.",
      "Improved mobile performance scores from 68 to 93 by optimizing assets and rendering."
    ]
  }],
  education: [{
    id: createId(),
    degree: "Bachelor of Computer Applications",
    school: "City University",
    start: "2022",
    end: "2025",
    details: "Relevant coursework: Web Development, Database Systems and Computer Networks."
  }],
  projects: [{
    id: createId(),
    name: "Resume-Forge",
    link: "github.com/yourname/resume-forge",
    description: "Created a browser-based ATS resume builder with local autosave, smart writing tools and print-ready PDF export."
  }],
  skills: "React, JavaScript, HTML, CSS, Git, Responsive Design, Accessibility",
  languages: "English, Hindi",
  template: "classic",
  accent: "#27d3c2"
};

export const guides = [
  {
    title: "How to write ATS-friendly experience bullets",
    text: "Start each bullet with a clear action verb, explain what you changed and add a truthful result. Avoid vague phrases such as responsible for or worked on.",
    points: ["Keep bullets between one and two lines.", "Use numbers only when they are accurate.", "Match the language of the job description naturally."]
  },
  {
    title: "Professional summary formula",
    text: "A strong summary quickly explains your target role, strongest skills and practical value. Keep it focused on what is relevant to the job.",
    points: ["Mention your professional direction.", "Add three or four relevant strengths.", "Keep it between two and four lines."]
  },
  {
    title: "Before exporting your resume",
    text: "Review the final PDF before applying. Confirm that dates, links, contact details and page breaks are correct.",
    points: ["Use a professional file name.", "Avoid unnecessary graphics.", "Keep the resume readable at normal zoom."]
  }
];
