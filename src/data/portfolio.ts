/**
 * ============================================================================
 * PORTFOLIO CONTENT CONFIGURATION — EDIT ALL TEXT & LINKS HERE
 * ============================================================================
 * Every editable field in the site lives inside `PORTFOLIO_DATA` below.
 * Search for `[FILL LATER]` to quickly find every placeholder to customize
 * without touching any layout or animation components.
 */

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
  // [FILL LATER] Your monogram/initials shown in the top bar and footer
  initials: 'S.B.',

  // [FILL LATER] Your full name split into two display lines for the hero reveal
  nameLines: ['Swarnava', 'Bag'] as [string, string],

  // [FILL LATER] Full name for alt text, copyright, and accessibility labels
  fullName: 'Swarnava Bag',

  // [FILL LATER] One-line role subtitle in the hero
  role: 'Computer Science Student',

  // [FILL LATER] Short editorial intro in Chapter 01 (2–3 concise sentences)
  heroIntro:
    'Studying the architecture of software systems, algorithms, and quiet human interfaces. Drawn to work where mathematical clarity meets thoughtful craft.',

  // [FILL LATER] Scroll invitation cue at the bottom of the hero
  scrollCue: 'Scroll to begin',

  // Transparent-background PNG cutouts — provided local assets only
  photos: {
    // Cutout A: dramatic side-lit subject cutout, looking up and to the right
    opening: {
      src: `${import.meta.env.BASE_URL}assets/pic-1.png`,
      width: 1257,
      height: 1500,
      // [FILL LATER] Update alt text if you replace your portrait cutout
      alt: 'Picture 1',
    },
    // Cutout B: softly lit subject cutout, looking to the left
    foundation: {
      src: `${import.meta.env.BASE_URL}assets/pic-2.png`,
      width: 1176,
      height: 1500,
      // [FILL LATER] Update alt text if you replace your portrait cutout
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
    // [FILL LATER] Editorial heading — `emphasis` is set in Newsreader italic
    headingStart: 'Built slowly, from',
    headingEmphasis: 'first principles',
    headingEnd: 'upward.',
    // [FILL LATER] Short bio paragraphs (2–3 crisp paragraphs work best)
    bio: [
      'I am a Computer Science undergraduate exploring how resilient systems and expressive interfaces are constructed. Most of my days move between low-level fundamentals, clean web engineering, and long walks with a notebook.',
      'Whether designing a compiler pass, structuring a database schema, or pacing the typography on a screen, I care about restraint—removing everything unnecessary until the core idea holds on its own.',
    ],
    // [FILL LATER] Key facts displayed in mono metadata rows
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
    // [FILL LATER] Replace with your actual university, coursework, and milestones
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
    // [FILL LATER] Customize each category and item below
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
          { name: 'Next.js [FILL LATER]', detail: 'Server rendering & full-stack routing' },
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
    // [FILL LATER] Replace with your 3–4 strongest projects and real GitHub/Live links
    items: [
      {
        id: 'proj-01',
        number: '01',
        title: 'Katha — Minimalist Key-Value Storage Engine',
        year: '2026',
        category: 'Systems Engineering',
        summary:
          'An append-only log-structured storage engine written from scratch with write-ahead logging, segmented compaction, and an interactive inspection CLI. [FILL LATER]',
        stack: ['C++20', 'LSM-Tree', 'POSIX I/O', 'CMake'],
        plateLabel: 'Figure 01 — Replace with architecture diagram or terminal capture',
        plateDimensions: '16 : 10 Plate',
        githubUrl: 'https://github.com/your-username/katha-kv',
        liveUrl: 'https://example.com/katha-notes',
      },
      {
        id: 'proj-02',
        number: '02',
        title: 'Folio — Collaborative Academic Paper Annotator',
        year: '2025',
        category: 'Full-Stack Web',
        summary:
          'A calm reading room for computer science study groups to highlight PDFs, anchor margin notes to citations, and export structured Markdown digests. [FILL LATER]',
        stack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
        plateLabel: 'Figure 02 — Replace with application interface screenshot',
        plateDimensions: '16 : 10 Plate',
        githubUrl: 'https://github.com/your-username/folio-reader',
        liveUrl: 'https://example.com/folio-live',
      },
      {
        id: 'proj-03',
        number: '03',
        title: 'Sutra — Deterministic Graph Algorithm Atlas',
        year: '2025',
        category: 'Algorithms & Visualisation',
        summary:
          'An interactive monograph explaining shortest-path and minimum spanning tree algorithms step-by-step with clean SVG stepping, cost tables, and invariant proofs. [FILL LATER]',
        stack: ['TypeScript', 'React', 'SVG Geometry', 'Tailwind CSS'],
        plateLabel: 'Figure 03 — Replace with graph stepping preview frame',
        plateDimensions: '16 : 10 Plate',
        githubUrl: 'https://github.com/your-username/sutra-atlas',
        liveUrl: 'https://example.com/sutra-atlas',
      },
      {
        id: 'proj-04',
        number: '04',
        title: 'Vayu — Lightweight HTTP/1.1 Server & Load Inspector',
        year: '2024',
        category: 'Networking',
        summary:
          'A single-dependency HTTP server built directly over non-blocking sockets to understand connection pooling, header parsing, and tail latency under load. [FILL LATER]',
        stack: ['C', 'TCP Sockets', 'epoll', 'Python'],
        plateLabel: 'Figure 04 — Replace with benchmark chart or latency trace',
        plateDimensions: '16 : 10 Plate',
        githubUrl: 'https://github.com/your-username/vayu-http',
        liveUrl: 'https://example.com/vayu-writeup',
      },
    ] as ProjectEntry[],
  },

  // Chapter 06 — Contact / Next
  contact: {
    // [FILL LATER] Large display invitation line
    invitationStart: 'Always open to thoughtful problems, honest craft, and the',
    invitationEmphasis: 'next conversation.',
    subnote:
      'Whether you are hiring for an engineering internship, collaborating on an open-source tool, or simply want to exchange notes on systems and design—my inbox is open.',
    // [FILL LATER] Replace with your actual email address
    email1: 'swarnava.bag@outlook.com',
    email2: 'bagswarnava3@gmail.com',
    // [FILL LATER] Replace with your real profile URLs and hosted resume PDF path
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
        handle: 'Curriculum Vitae — Updated 2026 [FILL LATER]',
        href: '#resume-placeholder',
        external: false,
      },
    ] as SocialLink[],
    // [FILL LATER] Quiet editorial colophon in footer
    colophon: 'Set in Newsreader, Schibsted Grotesk, and DM Mono.',
    year: '2026',
  },
} as const;
