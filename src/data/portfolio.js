/**
 * CENTRALIZED PORTFOLIO DATA
 * ------------------------------------------------------------
 * Edit this single file to update any text, link, mission,
 * skill, achievement, or resume setting across the entire site.
 *
 * All entries strictly reflect verified details provided by
 * Parth Sharma and his attached resume.
 */

export const portfolio = {
  meta: {
    siteTitle: 'PARTH SHARMA // COMMAND',
    monogram: 'PS',
    statusBadge: 'ACTIVE · SEEKING SDE INTERNSHIP',
    bootLines: [
      { id: '01', label: 'CORE SYSTEMS', status: 'ONLINE' },
      { id: '02', label: 'IDENTITY DOSSIER', status: 'VERIFIED' },
      { id: '03', label: 'MISSION ARCHIVE', status: 'LOADED' },
      { id: '04', label: 'POWER GRID MATRIX', status: 'CALIBRATED' },
      { id: '05', label: 'COMMS RELAY', status: 'READY' },
    ],
    // Optional: drop a static PDF into /public/resume.pdf and set this to '/resume.pdf'
    // to offer a direct PDF download alongside the built-in printable Resume Dossier.
    resumePdfUrl: null,
  },

  nav: [
    { id: 'home', label: 'Home' },
    { id: 'origin', label: 'Origin' },
    { id: 'training', label: 'Training' },
    { id: 'missions', label: 'Missions' },
    { id: 'lab', label: 'Lab' },
    { id: 'power-grid', label: 'Power Grid' },
    { id: 'education', label: 'Education' },
    { id: 'honour', label: 'Honour' },
    { id: 'signal', label: 'Signal' },
  ],

  identity: {
    fileCode: 'FILE // PS-2026',
    name: 'Parth Sharma',
    firstName: 'Parth',
    lastName: 'Sharma',
    avatarUrl: '/profile.png',
    role: 'Backend-focused Full-Stack Developer',
    institutionLine: 'B.Tech CSE, JIIT Noida',
    tagline:
      'Engineering resilient Spring Boot backends, cryptographic payment simulations, and full-stack analytics platforms.',
    primaryCta: { label: 'View Missions', href: '#missions' },
    secondaryCta: { label: 'Resume' },
    coreStats: [
      { label: 'Clearance', value: 'SDE Intern Target' },
      { label: 'Base', value: 'Noida, India' },
      { label: 'Primary Stack', value: 'Java · Spring Boot' },
      { label: 'DSA Record', value: '300+ Solved' },
    ],
    quickBadges: [
      'HCL Infosystems Intern',
      '300+ DSA Problems',
      'AMU Rank 1',
    ],
  },

  about: {
    eyebrow: 'DOSSIER 01',
    title: 'Origin Story',
    subtitle: 'Backend craft forged through systems work, algorithmic rigor, and real engineering practice.',
    summary:
      'Backend-focused full-stack developer with internship experience in Java and Spring Boot, and projects covering encryption, concurrency, and third-party API integration. With 300+ DSA problems solved and a Rank 1 diploma finish at AMU, I am currently seeking an SDE internship to build reliable, high-impact software.',
    pillars: [
      {
        code: 'SIG-01',
        title: 'Backend Engineering',
        detail: 'Internship experience building Spring Boot CRUD modules, layered REST APIs, and indexed MySQL queries.',
        accent: 'blue',
      },
      {
        code: 'SIG-02',
        title: 'Security & Concurrency',
        detail: 'Hybrid RSA-2048 + AES-256-GCM encryption and atomic duplicate-settlement protection under concurrent load.',
        accent: 'crimson',
      },
      {
        code: 'SIG-03',
        title: 'Algorithmic Discipline',
        detail: '300+ LeetCode problems spanning arrays, trees, graphs, sliding window, and dynamic programming.',
        accent: 'gold',
      },
    ],
    metrics: [
      { value: '300+', label: 'DSA Problems Solved', accent: 'blue' },
      { value: '9.1/10', label: 'AMU Diploma GPA · Rank 1', accent: 'gold' },
      { value: '2', label: 'Deployed Mission Systems', accent: 'crimson' },
    ],
  },

  experience: {
    eyebrow: 'DOSSIER 02',
    title: 'Field Training',
    subtitle: 'Real-world production exposure inside an enterprise internal-tools engineering team.',
    items: [
      {
        code: 'LOG-01',
        role: 'Intern',
        company: 'HCL Infosystems Limited',
        location: 'Noida, India',
        team: 'Enterprise internal-tools team',
        period: 'May 2026 – July 2026',
        highlights: [
          'Built and shipped CRUD backend modules in Spring Boot for an internal employee data-management portal, using a layered controller–service–repository architecture.',
          'Diagnosed slow queries on high-traffic endpoints and added targeted MySQL indexes to cut lookup latency; designed and tested REST APIs for employee data operations.',
          'Collaborated daily with senior engineers through Git-based version control and peer code reviews.',
        ],
        skills: ['Java', 'Spring Boot', 'MySQL', 'Git'],
        tags: ['Spring Boot', 'REST APIs', 'MySQL Indexing', 'Git Code Reviews'],
      },
    ],
  },

  missions: {
    eyebrow: 'DOSSIER 03',
    title: 'Missions',
    subtitle: 'Deployed engineering operations. Select any mission card to open its full tactical dossier.',
    items: [
      {
        id: 'upi-offline-mesh',
        code: 'MISSION // 01',
        title: 'UPI Offline Mesh',
        classification: 'Simulated Offline Payment System',
        status: 'DEPLOYED',
        accent: 'crimson',
        stackSummary: 'Spring Boot 3 · Java 17 · Spring Data JPA · H2 · RSA-2048/AES-256-GCM · JUnit 5',
        shortDescription:
          'Simulated offline UPI payments gossiped device-to-device over a Bluetooth-style mesh, protected with hybrid RSA-2048 + AES-256-GCM encryption and duplicate-settlement safeguards.',
        highlights: [
          'Built a Spring Boot backend that simulates offline UPI payments gossiped device-to-device over a Bluetooth-style mesh until a bridge node uploads them for settlement.',
          'Implemented hybrid RSA-2048 (OAEP) + AES-256-GCM encryption so intermediary devices cannot read payment payloads or alter them undetected.',
          'Prevented duplicate settlement using SHA-256 packet hashes and atomic ConcurrentHashMap.putIfAbsent; tested with three bridges delivering one packet concurrently.',
          'Created a TTL-based mesh simulator and dashboard showing payment injection, multi-hop gossip, bridge uploads, and ledger settlement.',
        ],
        capabilities: [
          { label: 'Encryption', value: 'RSA-2048 + AES-256-GCM' },
          { label: 'Deduplication', value: 'SHA-256 + putIfAbsent' },
          { label: 'Testing', value: 'JUnit 5 (3-Bridge Race)' },
          { label: 'Simulation', value: 'TTL Multi-Hop Mesh' },
        ],
        // Exact Power Grid skill names linked to this mission (used for interactive highlighting)
        relatedSkills: ['Java', 'Spring Boot', 'JPA'],
        techBadges: [
          'Spring Boot 3',
          'Java 17',
          'Spring Data JPA',
          'H2',
          'RSA-2048 (OAEP)',
          'AES-256-GCM',
          'JUnit 5',
        ],
        links: {
          code: 'https://github.com/parth7830/upi-offline-mesh-simulator',
          demo: 'https://upi-offline-mesh-2ioo.onrender.com/',
        },
      },
      {
        id: 'github-profile-analyzer',
        code: 'MISSION // 02',
        title: 'GitHub Profile Analyzer',
        classification: 'Developer Analytics Tool',
        status: 'DEPLOYED',
        accent: 'blue',
        stackSummary: 'Spring Boot 3 · WebClient · React · GitHub REST/GraphQL API · Docker',
        shortDescription:
          'Full-stack analytics platform combining GitHub REST and GraphQL APIs with weighted A–F repository scoring, a contribution heatmap, and containerized deployment.',
        highlights: [
          'Integrated GitHub REST and GraphQL APIs with paginated repository fetching (up to 300) and a REST-events fallback for contribution data.',
          'Designed a weighted A–F repository score (stars, forks, recency, license, description, activity) and a contribution heatmap.',
          'Built a React frontend with language-breakdown charts and profile statistics; containerized with Docker and deployed on Render.',
        ],
        capabilities: [
          { label: 'APIs', value: 'GitHub REST + GraphQL' },
          { label: 'Scoring', value: 'Weighted A–F Repo Grade' },
          { label: 'Visuals', value: 'Contribution Heatmap' },
          { label: 'Deployment', value: 'Docker on Render' },
        ],
        // Exact Power Grid skill names linked to this mission (used for interactive highlighting)
        relatedSkills: ['Java', 'Spring Boot', 'React', 'Docker'],
        techBadges: [
          'Spring Boot 3',
          'WebClient',
          'React',
          'GitHub REST API',
          'GitHub GraphQL API',
          'Docker',
          'Render',
        ],
        links: {
          code: 'https://github.com/parth7830/github-profile-analyzer',
          demo: 'https://github-profile-analyzer-l5fd.onrender.com/',
        },
      },
    ],
  },

  skills: {
    eyebrow: 'DOSSIER 04',
    title: 'Power Grid',
    subtitle: 'Interactive capability nodes. Select any skill to light up related missions and field experience.',
    groups: [
      {
        id: 'languages',
        label: 'Languages',
        code: 'PG-01',
        accent: 'gold',
        items: ['Java', 'JavaScript', 'SQL', 'HTML', 'CSS'],
      },
      {
        id: 'backend',
        label: 'Backend & Frameworks',
        code: 'PG-02',
        accent: 'crimson',
        items: ['Spring Boot', 'Spring Security', 'JPA', 'Hibernate', 'Node.js', 'Express'],
      },
      {
        id: 'frontend',
        label: 'Frontend',
        code: 'PG-03',
        accent: 'blue',
        items: ['React', 'Tailwind'],
      },
      {
        id: 'databases',
        label: 'Databases',
        code: 'PG-04',
        accent: 'gold',
        items: ['MySQL', 'MongoDB'],
      },
      {
        id: 'devops',
        label: 'DevOps & Tooling',
        code: 'PG-05',
        accent: 'blue',
        items: ['Docker', 'Git', 'GitHub Actions', 'Maven', 'Linux'],
      },
    ],
    fundamentals: [
      'DSA',
      'OOP',
      'Operating Systems',
      'DBMS',
      'Computer Networks',
      'REST API Design',
      'Query Indexing',
      'Context API',
      'Axios',
    ],
  },

  education: {
    eyebrow: 'DOSSIER 05',
    title: 'Education',
    subtitle: 'Academic foundations and technical honors.',
    items: [
      {
        code: 'EDU-01',
        institution: 'Jaypee Institute of Information Technology (JIIT)',
        location: 'Noida',
        degree: 'B.Tech in Computer Science & Engineering (Lateral Entry)',
        period: '2025 – 2028',
        detailLine: 'Aug 2025 – Present · 3rd Year · Expected 2028',
        scoreLabel: 'CGPA',
        scoreValue: '7.04 / 10',
        badge: 'IN PROGRESS',
        accent: 'blue',
      },
      {
        code: 'EDU-02',
        institution: 'Aligarh Muslim University (AMU)',
        location: 'Aligarh',
        degree: 'Diploma in Computer Science & Engineering',
        period: '2025',
        detailLine: 'Graduated May 2025 · First Division with Honours',
        scoreLabel: 'GPA',
        scoreValue: '9.1 / 10',
        badge: 'RANK 1 IN DEPARTMENT',
        accent: 'gold',
      },
    ],
  },

  achievements: {
    eyebrow: 'DOSSIER 06',
    title: 'Hall of Honour',
    subtitle: 'Verified ranks, problem-solving milestones, certifications, and hackathon campaigns.',
    items: [
      {
        code: 'HON-01',
        title: 'AMU Rank 1',
        subtitle: 'Diploma in CSE · 2025',
        description: 'Graduated top of department with 9.1/10 GPA and First Division with Honours.',
        accent: 'gold',
        icon: 'crown',
      },
      {
        code: 'HON-02',
        title: '300+ LeetCode Problems',
        subtitle: 'DSA & Competitive Practice',
        description:
          'Solved across arrays, trees, graphs, sliding window, and dynamic programming; consistent top-20% contest finishes.',
        accent: 'blue',
        icon: 'code',
      },
      {
        code: 'HON-03',
        title: 'HackerRank Software Engineer Intern',
        subtitle: 'Role Certification · Mar 2026',
        description: 'Certified covering problem solving and SQL fundamentals.',
        accent: 'crimson',
        icon: 'shield',
        link: {
          label: 'Verify Certificate',
          href: 'https://www.hackerrank.com/certificates/148ce5a8380a',
        },
      },
      {
        code: 'HON-04',
        title: 'Hackathon Campaigns',
        subtitle: 'Active Participant',
        description:
          'HACK-O-OCTO 4.0 (Chandigarh University with GDG, Oct 2026) and FETCH-A-THON 3.0 (GDG GCET with Fetch.ai).',
        accent: 'gold',
        icon: 'trophy',
      },
    ],
  },

  contact: {
    eyebrow: 'DOSSIER 07',
    title: 'Send a Signal',
    subtitle: 'Open for SDE internship opportunities, backend collaborations, and technical discussions.',
    email: 'parth.sharma.cse@gmail.com',
    phone: '+91 8791661939',
    location: 'Noida, India',
    links: [
      {
        id: 'email',
        label: 'Email Relay',
        value: 'parth.sharma.cse@gmail.com',
        href: 'mailto:parth.sharma.cse@gmail.com',
        copyable: true,
        accent: 'crimson',
      },
      {
        id: 'github',
        label: 'GitHub',
        value: 'github.com/parth7830',
        href: 'https://github.com/parth7830',
        external: true,
        accent: 'blue',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        value: 'in/parth-sharma-170189343',
        href: 'https://www.linkedin.com/in/parth-sharma-170189343/',
        external: true,
        accent: 'gold',
      },
    ],
  },

  resume: {
    headerLine: 'B.Tech CSE, JIIT Noida',
    summary:
      'Backend-focused full-stack developer with internship experience in Java and Spring Boot, and projects covering encryption, concurrency and third-party API integration. 300+ DSA problems solved. Seeking an SDE Internship.',
    skillsFormatted: [
      { category: 'Languages', list: 'Java, JavaScript (ES6+), SQL, HTML5, CSS3' },
      { category: 'Backend', list: 'Spring Boot 3, Spring Security 6, Spring Data JPA, Hibernate, REST API design' },
      { category: 'Frontend', list: 'React.js 18, Tailwind CSS, Context API, Axios' },
      { category: 'Databases & Tools', list: 'MySQL, MongoDB, query indexing, Docker, Git, GitHub Actions, Maven, Linux/Bash' },
      { category: 'CS Fundamentals', list: 'DSA, OOP, Operating Systems, DBMS, Computer Networks' },
    ],
    achievementsBullets: [
      'Rank 1, AMU Diploma (2025): graduated top of department.',
      'Solved 300+ LeetCode problems (arrays, trees, graphs, sliding window, dynamic programming); consistent top-20% contest finishes.',
      'HackerRank Software Engineer Intern role certification (Mar 2026), covering problem solving and SQL.',
      'Hackathons: HACK-O-OCTO 4.0, Chandigarh University with GDG (Oct 2026); FETCH-A-THON 3.0, GDG GCET with Fetch.ai.',
    ],
  },
}
