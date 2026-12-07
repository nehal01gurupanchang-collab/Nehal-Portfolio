/**
 * Central Editable Portfolio Data
 * ---------------------------------------------------------------------------
 * Update all portfolio copy, links, skills, projects, certifications,
 * experience, education/journey, Delhi visit, and assets in this single file.
 */

export const SITE_META = {
  initials: 'NG',
  fullName: 'Nehal Gurupanchang',
  firstName: 'NEHAL',
  lastName: 'GURUPANCHANG',
  roleLabel: 'Student Developer',
  tagline: 'CSE Undergraduate | AI & ML Enthusiast | Python Developer',
  heroCutoutImage: '/nehal-cutout.png',
  resumeUrl: '/resume.pdf',
  resumeDownloadName: 'Nehal_Gurupanchang_Resume.pdf',
};

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'journey', label: 'Journey' },
  { id: 'delhi-visit', label: 'Delhi Visit' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_DATA = {
  statusPill: 'Student Developer • B.Tech CSE (AI & ML)',
  primaryCta: { label: 'View Projects', href: '#projects' },
  secondaryCta: { label: 'Download Resume', href: SITE_META.resumeUrl },
};

export const ABOUT_DATA = {
  eyebrow: '01 / ABOUT',
  heading: 'Building Foundations in AI, ML & Code',
  photo: '/nehal.png',
  photoAlt: 'Nehal Gurupanchang at a Microsoft office visit',
  photoCaption: 'At a Microsoft office visit',
  bio: 'Nehal Gurupanchang — student developer pursuing B.Tech CSE (AI & ML, in association with Google) at Rungta International Skills University, Bhilai. From Tumsar, Maharashtra. Eager to learn and explore technology.',
  bentoCards: [
    {
      label: 'Program',
      value: 'B.Tech CSE (AI & ML, in association with Google)',
      accent: '#00A4EF',
    },
    {
      label: 'University',
      value: 'Rungta International Skills University, Bhilai',
      accent: '#A855F7',
    },
    {
      label: 'Hometown',
      value: 'Tumsar, Maharashtra',
      accent: '#FFB900',
    },
    {
      label: 'Mindset',
      value: 'Eager to learn and explore technology',
      accent: '#7FBA00',
    },
  ],
};

export const SKILLS_DATA = {
  eyebrow: '02 / SKILLS',
  heading: 'Anti-Gravity Skill Lab',
  subtitle:
    'Move your cursor inside the chamber or drag and toss the floating skill tiles.',
  resetLabel: 'Reset Orbit',
  items: [
    { id: 'python', name: 'Python', category: 'Language', accent: '#00A4EF' },
    { id: 'html', name: 'HTML', category: 'Markup', accent: '#F25022' },
    { id: 'css', name: 'CSS', category: 'Styling', accent: '#A855F7' },
    { id: 'javascript', name: 'JavaScript', category: 'Web', accent: '#FFB900' },
    { id: 'pandas', name: 'Pandas', category: 'Data', accent: '#7FBA00' },
    { id: 'matplotlib', name: 'Matplotlib', category: 'Charts', accent: '#00A4EF' },
    { id: 'management', name: 'Management', category: 'Leadership', accent: '#A855F7' },
  ],
};

export const EXPERIENCE_DATA = {
  eyebrow: '03 / EXPERIENCE',
  heading: 'Experience',
  items: [
    {
      id: 'full-stack-club',
      role: 'Team Member',
      organization: 'Full Stack Club — Rungta International Skills University',
      period: 'Nov 2026 - Present',
      accent: '#7FBA00',
    },
  ],
};

export const PROJECTS_DATA = {
  eyebrow: '04 / PROJECTS',
  heading: 'Featured Project',
  items: [
    {
      id: 'sales-data-analyzer',
      title: 'Sales Data Analyzer',
      subtitle: '1st Semester Python Project',
      description:
        'Works with CSV sales data using Pandas, with grouping and Matplotlib charts.',
      tags: ['Python', 'Pandas', 'CSV', 'Matplotlib', 'Grouping'],
    },
  ],
};

export const CERTIFICATIONS_DATA = {
  eyebrow: '05 / CERTIFICATIONS',
  heading: 'Coursera Course Certificates',
  verifyLabel: 'Verify',
  items: [
    {
      id: 'python-fundamentals',
      title: 'Python Programming Fundamentals',
      issuer: 'Microsoft',
      platform: 'Coursera Course Certificate',
      date: 'Nov 14, 2026',
      verifyUrl: 'https://coursera.org/verify/HHDWJE5NKQFS',
      accent: '#00A4EF',
    },
    {
      id: 'html-css-js',
      title: 'Introduction to HTML, CSS, & JavaScript',
      issuer: 'IBM',
      platform: 'Coursera Course Certificate',
      date: 'Nov 18, 2026',
      verifyUrl: 'https://coursera.org/verify/9LE98312N037',
      accent: '#A855F7',
    },
  ],
};

export const JOURNEY_EDUCATION_DATA = {
  eyebrow: '06 / JOURNEY & EDUCATION',
  heading: 'Education & Timeline',
  education: [
    {
      id: 'btech',
      degree: 'B.Tech',
      field: 'CSE (AI & ML, in association with Google)',
      institution: 'Rungta International Skills University, Bhilai',
      period: '2026-2030',
      accent: '#00A4EF',
    },
    {
      id: 'school',
      degree: 'Science (PCM)',
      field: 'Higher Secondary Education',
      institution: 'Shrinbai Neterwala School, Tumsar',
      period: '2024-2026',
      accent: '#FFB900',
    },
  ],
  milestones: [
    {
      id: 'club',
      tag: 'Nov 2026 - Present',
      title: 'Team Member — Full Stack Club',
      detail: 'Collaborating as a club team member.',
      accent: '#7FBA00',
    },
    {
      id: 'visit',
      tag: 'Tech Exposure',
      title: 'At a Microsoft office visit',
      detail: 'Visited the Microsoft office to observe modern engineering environments.',
      accent: '#F25022',
    },
    {
      id: 'certs',
      tag: 'Nov 2026',
      title: 'Coursera Course Certificates (Microsoft & IBM)',
      detail:
        'Completed Python Programming Fundamentals (Nov 14, 2026) and Introduction to HTML, CSS, & JavaScript (Nov 18, 2026).',
      accent: '#A855F7',
    },
    {
      id: 'project',
      tag: 'Project',
      title: 'Sales Data Analyzer',
      detail: 'Built CSV grouping and chart visualizations using Python, Pandas, and Matplotlib.',
      accent: '#00A4EF',
    },
  ],
};

export const DELHI_VISIT_DATA = {
  eyebrow: '07 / DELHI VISIT',
  heading: 'Delhi Visit',
  image: '/lotus.jpg',
  imageAlt: 'Lotus Temple in New Delhi at twilight',
  locationLabel: 'New Delhi, India',
  landmarkLabel: 'Lotus Temple & Delhi Metro',
};

export const CONTACT_DATA = {
  eyebrow: '08 / CONTACT',
  heading: 'Connect',
  subtitle: 'Reach out via email or follow along on GitHub, LinkedIn, and Instagram.',
  links: [
    {
      id: 'phone',
      label: 'Phone',
      handle: '+91 8329693049',
      href: 'tel:+918329693049',
      accent: '#FFB900',
      external: false,
    },
    {
      id: 'email',
      label: 'Email',
      handle: 'nehal01gurupanchang@gmail.com',
      href: 'mailto:nehal01gurupanchang@gmail.com',
      accent: '#F25022',
      external: false,
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: 'nehal01gurupanchang-collab',
      href: 'https://github.com/nehal01gurupanchang-collab',
      accent: '#7FBA00',
      external: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'nehal-gurupanchang',
      href: 'https://www.linkedin.com/in/nehal-gurupanchang-08a6493b8',
      accent: '#00A4EF',
      external: true,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@nehal_gurupanchang',
      href: 'https://instagram.com/nehal_gurupanchang',
      accent: '#A855F7',
      external: true,
    },
  ],
};
