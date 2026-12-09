export const PROFILE = {
  name: 'THOMI AKBAR',
  shortName: 'Thomi Akbar',
  role: 'FullStack Programmer',
  location: 'Jakarta, Indonesia',
  phone: '+6281219304063',
  email: 'thomiakbarwork@gmail.com',
  portrait: '/assets/thomi-portrait.png',
  summary:
    'Full Stack Programmer with experience in Java, Spring Boot, React.js, PHP, PostgreSQL, REST API, Linux and Nginx. Experienced across requirements analysis, application development, integration, UAT, production deployment and application support for insurance business operations.',
  highlights: [
    { label: 'Experience', value: '6+ Years' },
    { label: 'Education', value: 'GPA 3.56 / 4.00' },
    { label: 'Core Focus', value: 'Enterprise & Integration' },
    { label: 'Certifications', value: '4 Verified' },
  ],
}

export const EXPERIENCES = [
  {
    id: 'askrida',
    period: '03/2020 - Current',
    role: 'Staff Programm Development',
    company: 'PT Asuransi Bangun Askrida',
    location: 'Jakarta',
    current: true,
    responsibilities: [
      'Develop and enhance enterprise applications based on business requirements.',
      'Analyze user requirements, translate business needs into technical solutions, and coordinate implementation.',
      'Develop H2H banking integrations, internal dashboards, SPPD and application support systems.',
      'Prepare and coordinate application migration from development to production, UAT and production support.',
      'Collaborate with business users and supervisors to troubleshoot issues and deliver system improvements.',
    ],
  },
  {
    id: 'gunadarma-lab',
    period: '01/2015 - 06/2017',
    role: 'Assitant of Informatics Engineering LAB',
    company: 'Gunadarma University',
    location: 'Depok',
    current: false,
    responsibilities: [
      'Tutored students in application development.',
      'Prepared learning materials and practical exam questions.',
    ],
  },
]

export const EDUCATION = {
  period: '2014 - 2019',
  institution: 'Universitas Gunadarma',
  location: 'Depok',
  degree: 'Bachelor of Informatics Engineering',
  gpa: '3.56 out of 4.00',
}

export const SKILL_GROUPS = [
  {
    category: 'Programming Languages',
    items: ['Java', 'PHP', 'JavaScript', 'SQL'],
    level: 92,
  },
  {
    category: 'Backend Development',
    items: ['Spring Boot', 'REST API', 'JdbcTemplate', 'RestTemplate', 'WebSocket/STOMP'],
    level: 94,
  },
  {
    category: 'Frontend Development',
    items: ['React.js', 'HTML', 'CSS'],
    level: 88,
  },
  {
    category: 'Database',
    items: ['PostgreSQL'],
    level: 90,
  },
  {
    category: 'Tools & Infrastructure',
    items: ['Linux/CentOS', 'Nginx', 'Git', 'Application Deployment'],
    level: 86,
  },
]

export const ORGANIZATIONS = [
  {
    id: 'bem',
    title: 'BEM – Faculty of Industrial Technology, Universitas Gunadarma',
    period: '2015–2016',
    detail: 'Social Affairs and Community Service Division.',
  },
  {
    id: 'abmp',
    title: 'Abang Mpok Depok',
    period: '2018–2019',
    detail:
      '1st Runner-Up (2018) and Chairman of the Tourism Ambassador Election Committee (2019).',
  },
]

export const PROJECTS = [
  {
    id: 'h2h-banking',
    index: '01',
    title: 'H2H Banking Integration',
    category: 'Integration',
    tagline: 'Bank-to-Insurance Automated JSON Services',
    summary:
      'Integrated bank-to-insurance JSON services to automate insurance production validation and acceptance/rejection. Responsible for technical analysis, development, UAT, production rollout and Linux server setup.',
    techStack: ['Java', 'Spring Boot', 'REST API', 'RestTemplate', 'JSON', 'PostgreSQL', 'Linux/CentOS'],
    scope: [
      'Technical requirement analysis & bank-to-insurance payload mapping',
      'Automated insurance production validation and acceptance/rejection flow',
      'End-to-end UAT coordination & production rollout',
      'Linux server setup and production monitoring',
    ],
  },
  {
    id: 'dashboard-system',
    index: '02',
    title: 'Dashboard System',
    category: 'FullStack',
    tagline: 'National & Branch Production & PKS Monitoring',
    summary:
      'Built internal dashboards for national and branch production, PKS offer and PKS monitoring using JAVA Spring Boot, React.js and PostgreSQL.',
    techStack: ['Java Spring Boot', 'React.js', 'PostgreSQL', 'REST API'],
    scope: [
      'National and branch production visibility dashboards',
      'PKS offer tracking and PKS monitoring modules',
      'RESTful backend APIs with Java Spring Boot & PostgreSQL',
      'Interactive React.js frontend reporting views',
    ],
  },
  {
    id: 'core-support',
    index: '03',
    title: 'Core Support System',
    category: 'Support & Ops',
    tagline: 'Internal Application Support & Server Operations',
    summary:
      'Developed and maintained internal application support functions using PHP, PostgreSQL, JavaScript, Nginx and Linux, including deployment and troubleshooting.',
    techStack: ['PHP', 'PostgreSQL', 'JavaScript', 'Nginx', 'Linux'],
    scope: [
      'Internal application support tooling and operational utilities',
      'Database query handling & data support on PostgreSQL',
      'Nginx reverse proxy configuration and Linux deployment',
      'Production troubleshooting and rapid issue resolution',
    ],
  },
  {
    id: 'integrated-sppd',
    index: '04',
    title: 'Integrated SPPD System',
    category: 'Enterprise Workflow',
    tagline: 'End-to-End Business Travel & Accounting Workflow',
    summary:
      'Developed an end-to-end workflow covering employee travel requests, HR verification and approval, General Affairs execution, Finance disbursement and expense reconciliation (SPJ), up to automated accounting journal entries.',
    techStack: ['Java', 'Spring Boot', 'PostgreSQL', 'REST API', 'Enterprise Workflow'],
    scope: [
      'Employee travel request submission & multi-stage approval flow',
      'HR verification, General Affairs execution, and Finance disbursement',
      'Expense reconciliation (SPJ) module',
      'Automated accounting journal entry generation',
    ],
  },
]

export const CERTIFICATIONS = [
  {
    id: 'cert-flutter',
    year: '2021',
    title: 'Building Native Mobile Apps With Google Flutter',
    issuer: 'Inform IT',
  },
  {
    id: 'cert-itil',
    year: '2022',
    title: 'Mastering ITIL v4 Fundamental',
    issuer: 'Andalan Teknologi Inovasi',
  },
  {
    id: 'cert-sql',
    year: '2023',
    title: 'Performance Tuning and Optimizing SQL',
    issuer: 'Andalan Nusantara Teknologi',
  },
  {
    id: 'cert-spring',
    year: '2024',
    title: 'Mastering Spring MVC: Building Robust Java Web Applications',
    issuer: 'Inixindo Bandung',
  },
]
