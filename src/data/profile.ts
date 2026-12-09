export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  highlights?: string[];
}

export interface ExperienceEntry {
  role: string;
  organization: string;
  period: string;
  bullets: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export const PROFILE = {
  name: 'Toufik Dawaliby',
  initials: 'TD',
  title: 'AI & Automation Engineer',
  location: 'Lebanon',
  email: 'toufikdawaliby@gmail.com',
  linkedin: 'https://www.linkedin.com/in/toufik-dawaliby-b2b616325',
  linkedinHandle: 'toufik-dawaliby-b2b616325',
  github: 'https://github.com/toufikdawaliby',
  githubHandle: 'toufikdawaliby',
  cvUrl: '/Toufik-Dawaliby-CV.pdf',
  cvFileName: 'Toufik-Dawaliby-CV.pdf',
  avatarUrl: '/assets/profile.webp',
  heroIntro:
    'Computer Science graduate student at Lebanese University building privacy-aware AI tools, automated pipelines, and full-stack web applications. Focused on turning large language models and automation workflows into reliable software.',
  shortIntro:
    'Finished Masters 1 in Computer Science at Lebanese University seeking opportunities to apply and expand expertise in AI engineering, automation systems and intelligent software development.',
  aboutParagraphs: [
    'I completed my Masters 1 in Computer Science at Lebanese University after earning my Bachelor’s degree in Computer Science there. My focus sits at the intersection of applied AI engineering, workflow automation, and full-stack software development.',
    'Rather than treating AI as an isolated demo, I build end-to-end systems where language models work cleanly alongside structured backends, databases, and human checkpoints—from querying local spreadsheets via DuckDB without exposing private rows, to orchestrating OAuth2 publishing pipelines and scraping regional job boards asynchronously.',
    'I am looking for engineering roles where I can contribute across Python backends, React interfaces, and practical AI & automation systems while continuing to grow with experienced teams.',
  ],
  languages: [
    { name: 'English', level: 'Full professional proficiency' },
    { name: 'French', level: 'Full professional proficiency' },
    { name: 'Arabic', level: 'Full professional proficiency' },
  ],
  softSkills: ['Problem Solving', 'Fast Learner', 'Adaptability', 'Teamwork'],
  skillGroups: [
    {
      label: 'AI & Data Engineering',
      items: ['LLM APIs', 'Multimodal LLMs', 'Agentic AI', 'Pandas', 'Plotly', 'DuckDB', 'SQL'],
    },
    {
      label: 'Backend & Automation',
      items: ['Python', 'FastAPI', 'Node.js', 'Playwright', 'n8n', 'OAuth2', 'Redis', 'MySQL'],
    },
    {
      label: 'Frontend & Integrations',
      items: ['React', 'Vite', 'HTML / CSS / JS', 'REST APIs', 'Google Forms & Sheets'],
    },
  ] as SkillGroup[],
  experience: [
    {
      role: 'AI Course',
      organization: 'DOT',
      period: 'August 2026',
      bullets: [
        'Gained hands-on experience using AI tools and platforms to build and integrate AI-powered solutions.',
        'Learned to work with AI agents, automate tasks, and integrate agents into applications.',
      ],
    },
    {
      role: 'AI Bootcamp',
      organization: 'Zaka.ai',
      period: 'March 2025',
      bullets: [
        'Gained hands-on experience building and training Neural Network and Computer Vision models, applied NLP techniques, and analyzed temporal patterns.',
      ],
    },
  ] as ExperienceEntry[],
  education: [
    {
      degree: 'Masters 1 in Computer Science',
      institution: 'Lebanese University',
      period: 'Jul 2025 – Jul 2026',
    },
    {
      degree: 'Bachelor’s degree in Computer Science',
      institution: 'Lebanese University',
      period: 'Sep 2022 – Jul 2025',
    },
    {
      degree: 'Lebanese Baccalaureate Degree in General Science',
      institution: 'College du Christ Roi',
      period: 'Oct 2021 – Jun 2022',
    },
  ] as EducationEntry[],
};
