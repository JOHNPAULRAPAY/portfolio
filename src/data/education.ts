export interface EducationEntry {
  id: string;
  period: string;
  title: string;
  institution: string;
  track: string;
  summary: string;
  milestones: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
}

export const EDUCATION_TIMELINE: EducationEntry[] = [
  {
    id: 'bscs-degree',
    period: '2023 – Present',
    title: 'Bachelor of Science in Computer Science',
    institution: 'AMA ACLC College of Iriga',
    track: 'Software & Web Development Focus',
    summary:
      'Pursuing comprehensive training in algorithms, object-oriented programming, database management systems, and full-stack web application architecture.',
    milestones: [
      'Completed a 300-hour Administrative Assistant On-the-Job Training (OJT) internship',
      'Developing FAQ-SA, an automated student inquiry chatbot, as my thesis project',
      'Operated and Configured a live event tabulation system for school and municipal events',
      'Core tech stack: Python, PHP, JavaScript, React, HTML, CSS, and MySQL'
    ]
  },
  {
    id: 'foundation-stem',
    period: '2020 – 2022',
    title: 'Senior High School – TVL - ICT Programming',
    institution: 'ABE International Business College',
    track: 'Programming',
    summary:
      'Built initial confidence in computer hardware, logic formulation, structured HTML/CSS web pages, and foundational programming concepts.',
    milestones: [
      'Practiced basic database concepts, table structures, and queries with SQL',
      'Learned computer hardware fundamentals and structured problem-solving workflows'
    ]
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-ojt',
    title: 'Administrative Assistant',
    issuer: 'On-the-Job Training',
    year: 'July 2026 – September 2026'
  }
];

export const CURRENT_LEARNING: string[] = [
  'Developing FAQ-SA, a student FAQ chatbot thesis project, using Python, FastAPI REST APIs, and SQLite with SQLAlchemy',
  'Building a React and JavaScript chat interface connected to a custom FastAPI backend',
  'Deploying full-stack projects with Git, hosting the backend on Render and the frontend on GitHub Pages (managing CORS and environment variables)',
  
];
