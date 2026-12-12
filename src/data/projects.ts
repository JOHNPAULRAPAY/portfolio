export type ProjectCategory =
  | 'All Projects'
  | 'Frontend'
  | 'Backend'
  | 'Full Stack'
  | 'Academic Projects';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All Projects'>;
  year: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All Projects',
  'Frontend',
  'Backend',
  'Full Stack',
  'Academic Projects'
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'faq-chatbot-thesis',
    title: 'FAQ Chatbot Thesis Project',
    category: 'Academic Projects',
    year: '2026',
    description:
      'Ongoing thesis project building an automated FAQ chatbot to answer common questions quickly and accurately.',
    technologies: ['Python', 'Chatbot', 'NLP'],
    githubUrl: 'https://github.com/JOHNPAULRAPAY/FAQ_Chatbot_Thesis_Project',
    liveUrl: 'https://github.com/JOHNPAULRAPAY/FAQ_Chatbot_Thesis_Project'
  },
  {
    id: 'to-do-list-app',
    title: 'To-Do List App',
    category: 'Frontend',
    year: '2026',
    description:
      'Mobile task management app built with Expo and TypeScript for creating, organizing, and tracking daily to-do items.',
    technologies: ['TypeScript', 'Expo', 'React Native'],
    githubUrl: 'https://github.com/JOHNPAULRAPAY/To-do-list-app',
    liveUrl: 'https://github.com/JOHNPAULRAPAY/To-do-list-app'
  },
  {
    id: 'quizlet-expo-app',
    title: 'Quizlet App',
    category: 'Frontend',
    year: '2026',
    description:
      'Mobile flashcard and study quiz app built with Expo and React Native for creating and reviewing study sets.',
    technologies: ['TypeScript', 'Expo', 'React Native'],
    githubUrl: 'https://github.com/JOHNPAULRAPAY/quizlet',
    liveUrl: 'https://github.com/JOHNPAULRAPAY/quizlet'
  }
];
