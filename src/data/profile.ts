export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface ProfileData {
  name: string;
  brandMark: string;
  subtitle: string;
  description: string;
  email: string;
  location: string;
  aboutHeading: string;
  aboutLead: string;
  aboutParagraphs: string[];
  aboutHighlights: {
    label: string;
    value: string;
  }[];
  socials: SocialLink[];
}

export const PROFILE: ProfileData = {
  name: 'John Paul Rapay',
  brandMark: 'John Paul',
  subtitle: 'Computer Science Student | Aspiring Full-Stack Developer',
  description:
    'Building digital experiences through creativity, curiosity, and continuous learning.',
  email: 'johnpaulrapay312@gmail.com',
  location: 'Philippines',
  aboutHeading: 'Focused Discipline, Steady Growth',
  aboutLead:
    'Just like perfecting a single form through quiet repetition, I approach software development by building strong fundamentals first.',
  aboutParagraphs: [
    'I am a Computer Science student passionate about web development, programming logic, and creating software that is clear, fast, and dependable.',
    'From crafting responsive interfaces in React and JavaScript to building Python FastAPI backends, PHP web apps, and relational databases with SQLite and MySQL, I enjoy turning ideas into practical, deployed applications.',
    'Every project and academic milestone is an opportunity to write cleaner code, sharpen my fundamentals, and grow into a more capable developer.'
  ],
  aboutHighlights: [
    { label: 'Focus', value: 'Full-Stack Web Development' },
    { label: 'Degree', value: 'B.S. Computer Science' },
    { label: 'Approach', value: 'Simplicity, Speed & Craft' }
  ],
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/johnpaulrapay',
      handle: 'github.com/johnpaulrapay'
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/john-paul-rapay-34b059456/',
      handle: 'linkedin.com/in/johnpaulrapay'
    },
    {
      label: 'Upwork',
      href: 'https://www.upwork.com/freelancers/~01d4e226c695e8972d',
      handle: 'upwork.com/freelancers/johnpaulrapay'
    },
    {
      label: 'JobStreet',
      href: 'https://ph.jobstreet.com/profiles/johnpaul-rapay-r5tfxywcv1',
      handle: 'ph.jobstreet.com/profiles/johnpaul-rapay-r5tfxywcv1'
    },
    {
      label: 'Email',
      href: 'mailto:johnpaulrapay312@gmail.com',
      handle: 'johnpaulrapay312@gmail.com'
    }
  ]
};
