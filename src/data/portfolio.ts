export interface ChapterMeta {
  id: string;
  numeral: string;
  label: string;
  theme: 'dark' | 'light';
}

export interface KeyFact {
  label: string;
  value: string;
}

export interface EducationEntry {
  id: string;
  years: string;
  institution: string;
  degree: string;
  location: string;
  note: string;
  result: {
    label: string;
    value: string;
  };
}

export interface SkillGroup {
  category: string;
  index: string;
  items: {
    name: string;
    detail: string;
  }[];
}

export interface ProjectEntry {
  id: string;
  number: string;
  title: string;
  year: string;
  category: string;
  summary: string;
  stack: string[];
  plateLabel: string;
  plateDimensions: string;
  image?: string;
  githubUrl: string;
  liveUrl: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  external?: boolean;
}

export const PORTFOLIO_DATA = {
  initials: 'S.B.',
  nameLines: ['Swarnava', 'Bag'] as [string, string],
  fullName: 'Swarnava Bag',
  role: 'Computer Science Student',
  heroIntro:
    '',

  scrollCue: 'Scroll to begin',

  // Transparent-background PNG cutouts — provided local assets only
  photos: {
    // Cutout A: dramatic side-lit subject cutout, looking up and to the right
    opening: {
      src: `${import.meta.env.BASE_URL}assets/pic-1.png`,
      width: 1257,
      height: 1500,
      alt: 'Picture 1',
    },
    // Cutout B: softly lit subject cutout, looking to the left
    foundation: {
      src: `${import.meta.env.BASE_URL}assets/pic-2.png`,
      width: 1176,
      height: 1500,
      alt: 'Picture 2',
    },
  },

  // Chapter navigation & vertical scroll-journey markers
  chapters: [
    { id: 'beginning', numeral: '01', label: 'Beginning', theme: 'dark' },
    { id: 'foundation', numeral: '02', label: 'Foundation', theme: 'light' },
    { id: 'education', numeral: '03', label: 'Education', theme: 'light' },
    { id: 'craft', numeral: '04', label: 'Craft', theme: 'dark' },
    { id: 'work', numeral: '05', label: 'Work', theme: 'light' },
    { id: 'contact', numeral: '06', label: 'contact', theme: 'light' },
  ] as ChapterMeta[],

  // Chapter 02 — About / Foundation
  about: {
    headingStart: 'Built slowly, from',
    headingEmphasis: 'first principles',
    headingEnd: 'upward.',
    bio: [
      'I am a Computer Science undergraduate exploring how resilient systems and expressive interfaces are constructed. Most of my days move between low-level fundamentals, clean web engineering, and long walks with a notebook.',
      'Whether designing a compiler pass, structuring a database schema, or pacing the typography on a screen, I care about restraint—removing everything unnecessary until the core idea holds on its own.',
    ],
    facts: [
      { label: 'Location', value: 'Kolkata, India' },
      { label: 'Focus', value: 'Systems, Full-Stack & Design Engineering' },
      { label: 'Status', value: 'Open to Summer Internships & Research' },
      { label: 'Currently Reading', value: 'Machine learning and Backend development' },
    ] as KeyFact[],
  },

  // Chapter 03 — Education
  education: {
    headingStart: 'A formal',
    headingEmphasis: 'grounding',
    headingEnd: 'in computation.',
    entries: [
      {
        id: 'edu-1',
        years: '2025 — Present',
        institution: 'Ramakrishna Mission Residential College (Autonomous)',
        degree: 'B.Sc. in Computer Science',
        location: 'Kolkata, India',
        note: 'Core coursework in Data Structures, Operating Systems, Computer Networks, Database Management Systems, and Theory of Computation. Active contributor to the student systems lab.',
        result: {
          label: 'CGPA · 1st Year',
          value: '8.86',
        },
      },
      {
        id: 'edu-2',
        years: '2023 — 2025',
        institution: 'Bawali High School',
        degree: 'Higher Secondary — Mathematics, Physics, Chemistry & Computer Application',
        location: 'Bawali, India',
        note: 'Graduated with distinction in Mathematics and Computer Science; wrote my first pathfinding visualizers and command-line utilities during final year.',
        result: {
          label: 'Percentage',
          value: '88.4',
        },
      },
    ] as EducationEntry[],
  },

  // Chapter 04 — Skills / Craft (Dark Teal-Ink Chapter)
  skills: {
    headingStart: 'Instruments of the',
    headingEmphasis: 'craft',
    headingEnd: 'and how they fit together.',
    intro:
      'An index of languages, frameworks, and foundational ideas I reach for regularly—organized as a working table of contents rather than arbitrary percentages.',
    groups: [
      {
        index: 'I',
        category: 'Languages',
        items: [
          { name: 'C', detail: 'Memory layouts, algorithms, systems exercises' },
          { name: 'C++', detail: 'Strict domain modeling, frontend & Node services' },
          { name: 'Python', detail: 'Scripting, data pipelines, rapid prototyping' },
          { name: 'Java (Core)', detail: 'Object-oriented systems & coursework' },
          { name: 'SQL', detail: 'Relational schema design & query planning' },
        ],
      },
      {
        index: 'II',
        category: 'Frameworks',
        items: [
          { name: 'React & Vite', detail: 'Composable interfaces & motion choreography' },
          { name: 'Next.js', detail: 'Server rendering & full-stack routing' },
          { name: 'Node.js & Express', detail: 'REST APIs, middleware, lightweight servers' },
          { name: 'Tailwind CSS', detail: 'Design tokens & editorial layout grids' },
        ],
      },
      {
        index: 'III',
        category: 'Tools',
        items: [
          { name: 'Git & GitHub', detail: 'Clean commit histories, branching & review' },
          { name: 'Jupyter Notebook', detail: 'POSIX environments, bash automation, tmux' },
        ],
      },
      {
        index: 'IV',
        category: 'Concepts',
        items: [
          { name: 'Data Structures & Algorithms', detail: 'Graph traversal, dynamic programming, complexity' },
          { name: 'Operating Systems', detail: 'Concurrency, scheduling, virtual memory' },
        ],
      },
    ] as SkillGroup[],
  },

  // Chapter 05 — Projects / Work
  projects: {
    headingStart: 'Selected',
    headingEmphasis: 'works',
    headingEnd: 'and studies.',
    intro:
      'A curated ledger of projects built across coursework and quiet weekends. Select any row to inspect its architecture note and preview plate.',
    items: [
      {
        id: 'proj-01',
        number: '01',
        title: 'Face Recognition — PyTorch based face recognition system',
        year: '2026',
        category: 'Machine Learning / Computer Vision',
        summary:
          'A PyTorch face recognition system using a custom ResNet-style CNN with ArcFace loss to generate 512-dimensional embeddings for similarity-based face verification. Trained on a subset of VGGFace2, it includes preprocessing, training and evaluation workflows, reaching 84.92% verification accuracy.',
        stack: ['Python', 'PyTorch', 'OpenCV', 'NumPy', 'Jupyter Notebook'],
        githubUrl: 'https://github.com/swarnavabag/FaceRecognition-CNN',
      },
      {
        id: 'proj-02',
        number: '02',
        title: 'Atlas 0f Code — Official Webpage of RKMRC CS Depertment Club',
        year: '2026',
        category: 'Web Development',
        summary:
          'Atlas of Code is the official website of the Computer Science Club at Ramakrishna Mission Residential College (Autonomous), Narendrapur, showcasing its Competitive Programming and Software Development wings. Built with React, TypeScript, Vite, Tailwind CSS, Three.js and Framer Motion, it reflects the focus of the club on collaborative learning and real-world building.',
        stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Three.js', 'Framer Motion'],
        plateLabel: 'Figure 02 — Replace with application interface screenshot',
        plateDimensions: '16 : 10 Plate',
        image: `${import.meta.env.BASE_URL}assets/Atlas0fCode.png`,
        githubUrl: 'https://github.com/Atlas-0f-Code-RKMRC/The-Club-Atlas-0f-Code',
        liveUrl: 'https://the-club-atlas-0f-code.vercel.app/',
      },
    ] as ProjectEntry[],
  },

  // Chapter 06 — Contact / Next
  contact: {
    invitationStart: 'Always open to thoughtful problems, honest craft, and the',
    invitationEmphasis: 'next conversation.',
    subnote:
      'Whether you are hiring for an engineering internship, collaborating on an open-source tool, or simply want to exchange notes on systems and design—my inbox is open.',
    email1: 'swarnava.bag@outlook.com',
    email2: 'bagswarnava3@gmail.com',
    resumeLabel: 'Download Curriculum Vitae (PDF)',
    resumeUrl: '#resume-placeholder',
    socials: [
      {
        label: 'GitHub',
        handle: 'github.com/swarnavabag',
        href: 'https://github.com/swarnavabag',
        external: true,
      },
      {
        label: 'LinkedIn',
        handle: 'linkedin.com/in/swarnavabag',
        href: 'https://www.linkedin.com/in/swarnava-bag-24285435b?utm_source=share_via&utm_content=profile&utm_medium=member_android',
        external: true,
      },
      {
        label: 'Resume',
        handle: 'Curriculum Vitae — Updated 2026 [Not Availavable Right Now]',
        href: '#resume-placeholder',
        external: false,
      },
    ] as SocialLink[],
    colophon: 'Set in Newsreader, Schibsted Grotesk, and DM Mono.',
    year: '2026',
  },
} as const;
