export interface SkillItem {
  name: string;
  role: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces & client-side architecture',
    items: [
      { name: 'HTML', role: 'Semantic markup & accessibility' },
      { name: 'CSS', role: 'Responsive layouts & modern styling' },
      { name: 'JavaScript', role: 'Interactive DOM & async workflows' },
      { name: 'React', role: 'Component architecture & hooks' }
    ]
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Server logic & relational data',
    items: [
      { name: 'Python', role: 'Backend logic & automation' },
      { name: 'FastAPI', role: 'REST API endpoints & backend services' },
      { name: 'PHP', role: 'Server-side web applications' },
      { name: 'SQLite & SQLAlchemy', role: 'ORM models & embedded relational storage' },
      { name: 'MySQL', role: 'Relational schemas & SQL queries' }
    ]
  },
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Object-oriented & systems foundations',
    items: [
      { name: 'Java', role: 'OOP design & data structures' }
    ]
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Development workflow & deployment',
    items: [
      { name: 'VS Code', role: 'Primary code editor & debugging' },
      { name: 'Git', role: 'Branching, commits & version control' },
      { name: 'GitHub', role: 'Code hosting & collaboration' },
      { name: 'XAMPP', role: 'Local PHP & Apache/MySQL stack' }
    ]
  }
];
