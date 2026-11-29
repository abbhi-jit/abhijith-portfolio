export const profile = {
  name: 'Abhijith S',
  role: 'Computer Science Engineering student & developer',
  tagline:
    'I build web and mobile applications, and I care about how they look and feel as much as how they work.',
  location: 'Kerala, India',
  email: 'iamabhijith11@gmail.com',
  github: 'https://github.com/abbhi-jit',
  linkedin: 'https://linkedin.com/in/im-abhijiths/',
  instagram: 'https://instagram.com/abb.hi_',
  photo: 'assets/profile.jpeg',
};

export const about = {
  paragraphs: [
    "I'm Abhijith, a Computer Science Engineering student based in Kerala, India. I got into programming in school — C++ and basic web development were the first things that made the computer feel like a place where ideas could actually become real. That curiosity hasn't really worn off since.",
    'These days most of my time goes into web development and mobile apps. I enjoy working across the stack — structuring the interface, thinking through the data behind it, and paying attention to the design details in between. My coursework covers data structures and system fundamentals, and most of what I know about shipping things comes from building small projects and fixing them when they break.',
    'Outside of coursework I experiment with AI tooling and design. I like the space where engineering and interface design meet — where a product stops being a list of features and starts feeling like something someone would actually want to use.',
  ],
};

export type SkillGroup = {
  title: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: 'Programming languages',
    skills: ['JavaScript', 'Python', 'C', 'C++', 'SQL', 'Dart'],
  },
  {
    title: 'Frontend development',
    skills: ['HTML5', 'CSS3', 'React', 'Tailwind CSS', 'Flutter'],
  },
  {
    title: 'Backend & databases',
    skills: ['Node.js', 'Firebase', 'Firestore', 'SQL'],
  },
  {
    title: 'Tools & technologies',
    skills: ['Git & GitHub', 'VS Code', 'Figma', 'npm', 'ChatGPT', 'GitHub Copilot'],
  },
];

export type Project = {
  name: string;
  subtitle: string;
  problem: string;
  contribution: string;
  tech: string[];
  image?: string;
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    name: 'TIDE',
    subtitle: 'Task manager app',
    problem:
      'A minimal task manager for keeping daily work organised — creating tasks, tracking what is done, and staying focused without the clutter of heavier productivity tools.',
    contribution:
      'Designed and built the full application in Flutter: the interface, task state management, and persistence layer.',
    tech: ['Flutter', 'Dart'],
    image: 'assets/project-task-manager.png',
    github: 'https://github.com/abbhi-jit/tide_app',
    demo: 'https://abbhi-jit.github.io/tide_app/',
  },
  {
    name: 'Sendbro',
    subtitle: 'Ephemeral file sharing over the command line',
    problem:
      'Moving a file between machines usually means drag-and-drop through a website or an SSH copy. Sendbro makes it a one-line command instead — files stream straight to storage and disappear on their own, so nothing lingers longer than needed.',
    contribution:
      'Built the command-line client and the serverless pipeline: presigned upload URLs issued from edge workers, direct streaming to Cloudflare R2, automatic expiry after 24 hours, and deletion the moment a download limit is hit.',
    tech: ['JavaScript', 'Cloudflare Workers', 'Cloudflare R2', 'Edge database'],
    github: 'https://github.com/abbhi-jit/sendbro',
  },
  {
    name: 'Pulse',
    subtitle: 'AI automation agent',
    problem:
      'An agent that automates repetitive computer tasks by combining Python scripting with AI — an experiment in making everyday workflows run themselves.',
    contribution:
      'Designed the agent architecture and implemented the automation logic in Python, integrating AI services to interpret and execute tasks.',
    tech: ['Python', 'AI integration'],
    github: 'https://github.com/abbhi-jit/pulse',
  },
  {
    name: 'Portfolio',
    subtitle: 'This website',
    problem:
      'A home for my work — designed to present projects clearly and honestly, without noise.',
    contribution:
      'Designed and built the site myself: layout, typography, and every component. The first version was plain HTML, CSS, and JavaScript; this version is React.',
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
    image: 'assets/project-portfolio.png',
    github: 'https://github.com/abbhi-jit/abhijith-portfolio',
    demo: 'https://abbhi-jit.github.io/abhijith-portfolio/',
  },
];

export type JourneyItem = {
  period: string;
  title: string;
  subtitle: string;
  description: string;
};

export const journey: JourneyItem[] = [
  {
    period: '2023 — Present',
    title: 'B.Tech in Computer Science & Engineering',
    subtitle: 'Undergraduate',
    description:
      'Pursuing a degree in Computer Science & Engineering — building a foundation in data structures, systems, and full-stack development while shipping personal projects on the side.',
  },
  {
    period: '2021 — 2023',
    title: 'Higher Secondary Education',
    subtitle: 'Computer Science stream',
    description:
      'Completed +2 with a core focus on Computer Science. First real exposure to programming logic, C++, and web development basics — which is what set me on the software path.',
  },
];
