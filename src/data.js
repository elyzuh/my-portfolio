// Content lifted from Katrina's resume, structured for the components below.
// Keeping this separate from markup makes it easy to update copy later
// without touching layout code.

export const profile = {
  name: 'Katrina Ventura',
  shortName: 'Katrina Ventura',
  role: 'Web Designer/Developer · Artist',
  location: 'Cebu City, Philippines',
  email: 'katrinaelyza.ventura@gmail.com',
  phone: '0961 024 2781',
  blurb:
    "I'm Kat, a 23-year old aspiring full stack developer. I love to draw, design and build stuff. Feel free to explore my portfolio and skim through my projects and experiences.",
}

export const education = {
  school: 'University of San Carlos — Talamban Campus',
  address: 'Sitio Nasipit, Cebu City',
  degree: 'B.S. Computer Science',
  period: '2022 — 2026',
  coursework: [
    'Machine Learning',
    'Data Structures & Algorithms',
    'Database Systems',
    'UI/UX Design',
    'Web Development',
  ],
  thesis:
    'A Deep Learning Approach to Infectious Disease Forecasting using a Susceptible-Exposed-Infectious-Recovered (SEIR) Based Framework',
}

export const experience = [
  {
    id: 'innovare',
    role: 'Public Relations Officer (PRO)',
    org: 'Innovare: USC Competition Guild',
    period: 'Jun 2024 — May 2026',
    points: [
      "Design and create engaging PR pubmats for Innovare's events, boosting visibility on Facebook and Instagram.",
      'Collaborate with the team to craft visual campaigns that promote innovation and community engagement at USC Talamban Campus.',
      "Manage content creation and scheduling to keep Innovare's branding and messaging consistent.",
    ],
  },
  {
    id: 'freelance',
    role: 'Freelance Graphic & Digital Artist',
    org: 'Self-employed',
    period: 'Jan 2023 — Present',
    points: [
      'Deliver graphic designs and digital artwork for clients across industries, specializing in social media visuals, branding, and promotional materials.',
      'Combine creative storytelling with technical execution to produce designs that resonate with diverse audiences.',
      'Work in Procreate, Canva, and Figma to create illustrations, posters, and digital assets tailored to client needs.',
    ],
  },
  {
    id: 'gdsc',
    role: 'Member, Google Developer Student Clubs (GDSC)',
    org: 'Google Developer Student Clubs — University of San Carlos',
    period: 'Aug 2022 — Aug 2023',
    points: [
      'Active participant in workshops, tech talks, and guest speaker sessions led by industry professionals.',
      'Engaged in community-driven learning on modern web, mobile, and cloud technologies.',
      'Recognized for contributions to the developer community and technical skill-building.',
    ],
  },
  {
    id: 'zenpos',
    role: 'Product Specialist Intern (OJT)',
    org: 'Zenpos.co — CodeLikeUs Technologies Inc.',
    period: 'Sep 2025 — Dec 2025',
    points: [
      'Conducted in-person and virtual client training on the Zenpos.co cloud-based POS system.',
      'Demonstrated sales processing, inventory management, reporting, and receipt printing.',
      'Guided clients on POS terminal navigation, system setup, and troubleshooting.',
    ],
  },
]

export const projects = [
  {
    id: 'jeepheap',
    name: 'JeepHeap',
    tagline: 'Monitoring Jeepney Remittance',
    period: 'Dec 2023',
    description:
      'A web-based system that digitizes fare remittance for jeepney cooperatives, built with a four-person team. Designed the MySQL schema for remittance tracking and built the cashier/PAO-facing interface.',
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    swatch: 'violet',
  },
  {
    id: 'kuripot',
    name: 'Kuripot',
    tagline: 'A Finance Tracker Application',
    period: 'Nov — Dec 2024',
    description:
      'A full-stack personal finance tracker built with a three-person team, using React on the client and Express + Sequelize with PostgreSQL on the server. Worked as UI/UX designer and frontend developer, with some backend bug-fixing.',
    stack: ['React', 'Express', 'Sequelize', 'PostgreSQL'],
    swatch: 'magenta',
  },
  {
    id: 'unistay',
    name: 'UniStay',
    tagline: 'USC Dorm Management & Reservation System',
    period: 'Feb — May 2024',
    description:
      'A Figma prototype automating dormitory operations — room assignments, resident records, maintenance scheduling, and occupancy tracking — designed for accuracy and speed over manual processes, with authentication, encryption, and role-based access built into the flows.',
    stack: ['Figma', 'UI/UX', 'Prototyping'],
    swatch: 'coral',
  },
]


export const certificates = [
  {
    id: 'uiux',
    name: 'Foundations of User Experience (UX) Design',
    org: 'Google and Coursera',
    period: 'July 2026',
    detail:
      'Covered foundational UX concepts including user-centered design, the UX design process, accessibility, design sprints, user research, ideation, wireframing, and usability testing.',
  },
  {
    id: 'webdesign',
    name: 'Creative Web Design Certification',
    org: 'Call Center Academy (CCA), TESDA-Accredited',
    period: 'Nov — Dec 2023',
    detail:
      'Core competencies: HTML/CSS structure, responsive layout, page styling, text formatting, spacing & positioning, animation, and simple interactive forms.',
    meta: 'Certificate No. 202107220063',
  },
  {
    id: 'gdscmember',
    name: 'Google Developer Student Clubs Member Certification',
    org: 'University of San Carlos — Talamban Campus',
    period: 'Aug 2022 — Aug 2023',
  },
  {
    id: 'cybersecurity',
    name: 'Introduction to Cybersecurity',
    org: 'Cisco Networking Academy',
    period: 'Issued Sep 2024',
    detail: 'Foundational cybersecurity concepts, threats, and defense strategies.',
  },
  {
    id: 'ccna',
    name: 'CCNA: Switching, Routing, and Wireless Essentials',
    org: 'Cisco Networking Academy',
    period: 'Issued Dec 2024',
    detail: 'Hands-on training in network fundamentals, IP connectivity, routing, switching, and wireless configuration.',
  },
]

export const skills = [
  {
    category: 'Languages',
    items: ['JavaScript', 'TypeScript', 'Python', 'C', 'HTML5', 'CSS3'],
  },
  {
    category: 'Frameworks & Libraries',
    items: ['React', 'Node.js', 'Vite', 'Tailwind CSS', 'NPM', 'Nodemon'],
  },
  {
    category: 'Tools & Platforms',
    items: ['Git', 'GitHub', 'MySQL', 'Postman', 'Jupyter Notebook', 'Figma', 'Canva'],
  },
  {
    category: 'Design',
    items: ['UI/UX Design', 'Graphic Design', 'Digital Art', 'Social Media Content'],
  },
]
