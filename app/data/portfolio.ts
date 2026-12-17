// All portfolio content lives here so the design components stay presentation-only.

export const profile = {
  name: 'Kavindu Sahan Silva',
  short: 'Kavindu',
  handle: 'kavi-ya',
  roles: ['Cyber Security Undergraduate', 'CTF Player', 'Network Enthusiast', 'Blue-Team Builder'],
  tagline: 'Securing the digital world, one byte at a time.',
  location: 'Homagama, Sri Lanka',
  email: 'kavindusahansilva@gmail.com',
  phone: '+94 701 296 488',
  cv: 'KavinduSahan_CV.pdf',
  avatar:
    'https://avatars.githubusercontent.com/u/176293037?s=400&u=09a691c0942acb7a9b4abf7b9bbb6f5b51872c33&v=4',
  bio: [
    "I'm a Cyber Security undergraduate at SLIIT focused on network security, penetration testing and cryptography.",
    'I enjoy building defensive tooling, from firewall dashboards to steganography analysers, and testing my skills in CTFs. I want to help organisations and people stay ahead of emerging threats.',
  ],
  focus: ['Network Security', 'Penetration Testing', 'Cryptography', 'Threat Analysis'],
};

export const socials = [
  { name: 'GitHub', href: 'https://github.com/kavi-ya', icon: 'fab fa-github' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/kavindu-sahan-silva', icon: 'fab fa-linkedin-in' },
  { name: 'Instagram', href: 'https://www.instagram.com/kavi_y.a/', icon: 'fab fa-instagram' },
  { name: 'Discord', href: 'https://discord.com/users/gxkavindu', icon: 'fab fa-discord' },
];

export const navLinks = [
  { name: 'home', href: '#home' },
  { name: 'about', href: '#about' },
  { name: 'journey', href: '#journey' },
  { name: 'skills', href: '#skills' },
  { name: 'projects', href: '#projects' },
  { name: 'badges', href: '#badges' },
  { name: 'contact', href: '#contact' },
];

export type JourneyType = 'EDU' | 'AWARD' | 'PROJECT' | 'CERT';

export const journey: { date: string; type: JourneyType; title: string; org?: string; text: string; icon: string; items?: string[] }[] = [
  {
    date: 'Jun 2024 – Jul 2028',
    type: 'EDU',
    title: 'BSc (Hons) Information Technology – Cyber Security',
    org: 'Sri Lanka Institute of Information Technology (SLIIT)',
    text: "Dean's List – Semester 1 & 3",
    icon: 'fas fa-graduation-cap',
  },
  {
    date: 'Late 2025',
    type: 'PROJECT',
    title: 'Hospital Management System',
    text: 'Hospital administration software covering patient admission, doctor scheduling, pharmacy inventory and billing. Built on OOP principles with secure database connectivity.',
    icon: 'fas fa-hospital',
  },
  {
    date: '2025',
    type: 'AWARD',
    title: 'Bashaway 2025 – 1st Runner Up',
    text: 'Took 1st Runner-up at Bashaway 2025, a leading cyber security competition.',
    icon: 'fas fa-trophy',
  },
  {
    date: 'Sep 2025',
    type: 'PROJECT',
    title: 'EduFix – Academic Help Desk',
    text: 'Full-stack help desk with ticket management, real-time support tracking and role-based access.',
    icon: 'fas fa-chalkboard-teacher',
  },
  {
    date: 'Jul 2025',
    type: 'PROJECT',
    title: 'Exam Management System',
    text: 'Enterprise Java application: a real-time examination platform with RBAC for admins, teachers and students.',
    icon: 'fas fa-file-alt',
  },
  {
    date: 'Sep 2024',
    type: 'PROJECT',
    title: 'Greenhouse Automation System',
    text: 'IoT environmental control using Arduino, C++, Firebase and Next.js.',
    icon: 'fas fa-leaf',
  },
  {
    date: '2023',
    type: 'EDU',
    title: 'G.C.E. Advanced Level – Engineering Technology',
    text: 'District Rank: 10th · Presidential Award Recipient',
    icon: 'fas fa-school',
  },
  {
    date: 'Ongoing',
    type: 'CERT',
    title: 'Certifications',
    text: '',
    icon: 'fas fa-certificate',
    items: [
      'CPPS Phishing Prevention — Hack & Fix',
      'Advent of Cyber 2025 — TryHackMe',
      'Web Penetration Tester — HTB (in progress)',
      'Full Stack Development — UoM 2024',
    ],
  },
];

export const skillGroups = [
  {
    id: 'SEC',
    title: 'Security Tooling',
    icon: 'fas fa-user-secret',
    skills: [
      { name: 'Nmap', level: 75, icon: 'fas fa-network-wired' },
      { name: 'Burp Suite', level: 70, icon: 'fas fa-bug' },
      { name: 'Wireshark', level: 65, icon: 'fas fa-wave-square' },
      { name: 'Metasploit', level: 60, icon: 'fas fa-bomb' },
    ],
  },
  {
    id: 'DEV',
    title: 'Programming',
    icon: 'fas fa-code',
    skills: [
      { name: 'JavaScript / TypeScript', level: 85, icon: 'fab fa-js' },
      { name: 'Java', level: 80, icon: 'fab fa-java' },
      { name: 'Python', level: 75, icon: 'fab fa-python' },
      { name: 'C / C++', level: 70, icon: 'fas fa-file-code' },
    ],
  },
  {
    id: 'WEB',
    title: 'Frontend & Backend',
    icon: 'fas fa-layer-group',
    skills: [
      { name: 'React.js', level: 85, icon: 'fab fa-react' },
      { name: 'Next.js', level: 80, icon: 'fas fa-server' },
      { name: 'Node.js', level: 75, icon: 'fab fa-node' },
      { name: 'Spring Framework', level: 65, icon: 'fas fa-leaf' },
    ],
  },
  {
    id: 'OPS',
    title: 'Cloud & Database',
    icon: 'fas fa-database',
    skills: [
      { name: 'MySQL', level: 85, icon: 'fas fa-database' },
      { name: 'MongoDB', level: 80, icon: 'fas fa-leaf' },
      { name: 'GCP / AWS', level: 70, icon: 'fab fa-aws' },
      { name: 'Docker', level: 65, icon: 'fab fa-docker' },
    ],
  },
];

export type ProjectCategory = 'security' | 'tools' | 'web';

export const projects: { title: string; category: ProjectCategory; text: string; tech: string[]; repo: string; featured?: boolean }[] = [
  {
    title: 'Rampart',
    category: 'security',
    featured: true,
    text: 'Self-hosted, read-only security dashboard for FortiGate firewalls: live threat analysis, threat intel, ATT&CK mapping, policy audits, alerts and reports from syslog.',
    tech: ['Python', 'FortiGate', 'MITRE ATT&CK', 'Syslog'],
    repo: 'https://github.com/Kavi-ya/Rampart',
  },
  {
    title: 'Steg-Analyzer',
    category: 'security',
    text: 'All-in-one steganography toolkit for finding and pulling hidden data out of files.',
    tech: ['Python', 'Forensics', 'Steganography'],
    repo: 'https://github.com/Kavi-ya/Steg-Analyzer',
  },
  {
    title: 'CTF-Skills',
    category: 'security',
    text: 'CTF playbook covering attack patterns, exploit primitives and decoy recognition across web, pwn, crypto and forensics.',
    tech: ['CTF', 'Web', 'Pwn', 'Crypto'],
    repo: 'https://github.com/Kavi-ya/CTF-Skills',
  },
  {
    title: 'Dealer DB Vulnerabilities',
    category: 'security',
    text: 'Security assessment of a dealer sales-reporting database: finding, demonstrating and documenting its vulnerabilities.',
    tech: ['Python', 'SQL', 'Vulnerability Assessment'],
    repo: 'https://github.com/Kavi-ya/Dealer-sales-reporting-database-Vulnerabilities',
  },
  {
    title: 'rMQR Reader',
    category: 'tools',
    text: 'Reader for Rectangular Micro QR (rMQR) codes.',
    tech: ['Python', 'Computer Vision'],
    repo: 'https://github.com/Kavi-ya/rmqr-reader',
  },
  {
    title: 'SliitScope',
    category: 'tools',
    text: 'Browser extension that adds features to the SLIIT Course Web.',
    tech: ['JavaScript', 'Chrome Extension'],
    repo: 'https://github.com/Kavi-ya/Course-Web',
  },
  {
    title: 'EduFix',
    category: 'web',
    text: 'Central academic and administrative help desk with ticketing, live tracking and role-based access.',
    tech: ['Java', 'HTML', 'RBAC'],
    repo: 'https://github.com/Kavi-ya/EduFix',
  },
  {
    title: 'Hospital Management System',
    category: 'web',
    text: 'Patient admission, doctor scheduling, pharmacy inventory and billing in one system.',
    tech: ['Java', 'OOP', 'SQL'],
    repo: 'https://github.com/Kavi-ya/Hospital-Management-System',
  },
];

export const badges = [
  {
    title: 'Web Penetration Tester',
    issuer: 'Hack The Box',
    tag: 'Job Role Path',
    text: 'Advanced path covering web security assessment, attack tactics and professional vulnerability reporting with industry-proven methods.',
    icon: 'fas fa-cube',
    tone: 'ok',
  },
  {
    title: 'Bashaway 2025',
    issuer: 'Inter-University CTF',
    tag: '1st Runner Up',
    text: 'Took 2nd place in the inter-university CTF competition with hands-on security skills.',
    icon: 'fas fa-trophy',
    tone: 'warn',
  },
  {
    title: 'CPPS Phishing Prevention',
    issuer: 'Hack & Fix',
    tag: 'Certified',
    text: 'Training in spotting and stopping phishing attacks and security weaknesses.',
    icon: 'fas fa-fish',
    tone: 'crit',
  },
];
