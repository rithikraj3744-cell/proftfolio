import { Project, SkillCategory, Achievement, EducationItem, CodingStats } from '../types/portfolio';

export const PERSONAL_INFO = {
  name: 'Rithikraj A',
  title: 'IT Student • Aspiring AI Engineer • Software Developer',
  tagline: 'Information Technology Student | Aspiring AI Engineer | Software Developer',
  college: 'Bannari Amman Institute of Technology',
  year: '3rd Year B.Tech IT',
  location: 'Tamil Nadu, India',
  email: 'rithikraj3744@gmail.com', // easily editable by user
  github: 'https://github.com/rithikraj3744-cell', // editable
  linkedin: 'https://www.linkedin.com/in/rithikraj-a-4a325632a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', // editable
  leetcode: 'https://leetcode.com/u/RITHIKRAJ46/', // editable
  resumeUrl: '/resume_rithikraj_a.pdf',
  bioShort: 'I’m an Information Technology student passionate about Artificial Intelligence, software development, problem solving, and building practical technology solutions.',
  bioLong: `I am currently pursuing my 3rd year in B.Tech Information Technology at Bannari Amman Institute of Technology, Tamil Nadu. My passion lies at the intersection of Artificial Intelligence, Intelligent Systems, and Software Engineering. I take pride in tackling complex algorithmic challenges, architecting scalable web applications, and building data-driven systems that solve real-world problems.`
};

export const CORE_INTERESTS = [
  { title: 'Artificial Intelligence', desc: 'Neural networks, generative models, and intelligent system architectures.' },
  { title: 'Machine Learning', desc: 'Predictive modeling, data analytics, and computer vision algorithms.' },
  { title: 'Software Development', desc: 'Clean code principles, scalable full-stack development, and app engineering.' },
  { title: 'Data Structures & Algorithms', desc: 'Efficient computational problem solving, graph theory, and optimization.' },
  { title: 'Database Management', desc: 'Relational & NoSQL databases, schema optimization, and real-time synchronization.' },
  { title: 'Computer Networks & OS', desc: 'System fundamentals, socket communications, concurrent processes, and protocols.' },
  { title: 'Web Development', desc: 'Modern reactive web interfaces, APIs, serverless functions, and glassmorphic designs.' }
];

export const PROJECTS: Project[] = [
  {
    id: 'teamsync',
    title: 'TeamSync',
    subtitle: 'Cross-Platform Team Dashboard & Android App',
    description: 'Team management web application that evolved into a full-fledged native Android app using Capacitor with automated LeetCode metrics synchronization.',
    problem: 'Managing tech team performance metrics and member progress across different web and mobile interfaces required unified live data syncing and native file handling capabilities.',
    solution: 'Engineered a real-time reactive dashboard using Firebase Firestore, built a Vercel serverless proxy for automated LeetCode metric syncing, and implemented a custom native Java plugin (DownloaderPlugin.java) to enable native Android file saves in Capacitor.',
    technologies: ['HTML/CSS/JS', 'Firebase Firestore', 'Firebase Storage', 'Capacitor', 'Android (Java)', 'Vercel Serverless'],
    keyFeatures: [
      'Personal member dashboards with live performance analytics',
      'LeetCode statistics auto-sync via custom Vercel serverless proxy',
      'Hand-rolled DownloaderPlugin.java for native Android file system saves',
      'Firebase Firestore real-time state synchronization',
      'Packaged cross-platform Android build optimized for mobile performance'
    ],
    image: '/images/teamsync.png',
    githubUrl: 'https://github.com/rithikraj3744-cell/Teamsync-v11-02-04-26.git',
    liveUrl: 'teamsyncv11.vercel.app',
    category: 'Mobile & Web',
    featured: true
  },
  {
    id: 'ai-higher-ed',
    title: 'AI-Based Higher Education Intelligence Platform',
    subtitle: 'Intelligent Adaptive Learning & Recommendations',
    description: 'An intelligent learning platform designed to analyze learner needs and provide personalized educational insights, recommendations, and learning support.',
    problem: 'Traditional educational portals treat all students homogeneously, missing skill gaps and failing to tailor learning paths based on individual velocity and comprehension.',
    solution: 'Designed an AI engine that continuously evaluates student performance metrics to deliver dynamically adapted course recommendations, target skill gap diagnostics, and interactive learning assistance.',
    technologies: ['Artificial Intelligence', 'Generative AI', 'Web Development', 'Database Systems', 'Python'],
    keyFeatures: [
      'Automated learner skill diagnostic engine',
      'Dynamic curriculum & resource recommendations',
      'AI learning support chat assistant',
      'Interactive student performance analytics dashboard',
      'Comprehensive institutional competency reporting'
    ],
    image: '/images/ai_education.png',
    githubUrl: '',
    liveUrl: '',
    category: 'AI/ML',
    featured: true
  },
  {
    id: 'learning-journey-designer',
    title: 'Automated Competency-Based Learning Journey Designer',
    subtitle: 'Generative AI & Knowledge Graph Pathway Architect',
    description: 'A Generative AI and knowledge-graph based platform that creates personalized learning journeys based on learner competencies, skill gaps, and career goals.',
    problem: 'Career aspirants struggle to map out clear, structured learning steps that bridge specific technical skill gaps for complex tech roles.',
    solution: 'Leveraged Knowledge Graphs to model skill relationships and prerequisite topologies, combined with Generative AI to automatically generate step-by-step milestone roadmaps customized to target job roles.',
    technologies: ['Generative AI', 'Knowledge Graphs', 'Python', 'Web Technologies', 'Graph Databases'],
    keyFeatures: [
      'Knowledge Graph modeling of tech skill hierarchies and prerequisites',
      'Generative AI custom milestone roadmap synthesizer',
      'Target career gap analyzer & competency matcher',
      'Interactive node-based visual roadmap explorer',
      'Adaptive milestone tracking with progress checkpointing'
    ],
    image: '/images/learning_designer.png',
    githubUrl: 'https://github.com/rithikraj-a/learning-journey-designer',
    liveUrl: '#',
    category: 'AI/ML',
    featured: true
  },
  {
    id: 'smart-complaint-priority',
    title: 'Smart Complaint Priority System',
    subtitle: 'AI Automated Ticket Analysis & Categorization',
    description: 'An AI-assisted platform for managing college complaints by automatically analyzing, categorizing, and prioritizing campus grievance reports.',
    problem: 'Manual triaging of college facility and academic grievances causes delays, mismatched urgency levels, and unaddressed critical campus issues.',
    solution: 'Built an NLP-powered classification pipeline that analyzes text descriptions of submitted complaints, assigns priority weights based on severity keywords, and routes tickets to appropriate departments.',
    technologies: ['Artificial Intelligence', 'Python', 'Database (MySQL)', 'Web Development', 'NLP'],
    keyFeatures: [
      'Natural Language Processing for automated grievance severity assessment',
      'Dynamic high/medium/low priority queue assignment',
      'Department-specific ticket routing & status lifecycle tracking',
      'Admin analytics overview with resolution time metrics',
      'Automated email notifications to grievance handlers'
    ],
    image: '/images/smart_complaint.png',
    githubUrl: 'https://github.com/rithikraj-a/smart-complaint-priority-system',
    liveUrl: '#',
    category: 'Full Stack',
    featured: false
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Programming Languages',
    description: 'Core languages for systems, algorithms, and application logic.',
    skills: [
      { name: 'Python', level: 'Intermediate / Core', percentage: 85 },
      { name: 'C++', level: 'Intermediate', percentage: 78 },
      { name: 'C', level: 'Intermediate', percentage: 75 },
      { name: 'Java', level: 'Intermediate', percentage: 72 }
    ]
  },
  {
    category: 'Web Development',
    description: 'Technologies for responsive user interfaces and web services.',
    skills: [
      { name: 'HTML5 / Semantic Web', level: 'Proficient', percentage: 90 },
      { name: 'CSS3 / Modern Styling', level: 'Proficient', percentage: 88 },
      { name: 'JavaScript (ES6+)', level: 'Intermediate', percentage: 82 }
    ]
  },
  {
    category: 'Database Systems',
    description: 'Data storage, relational queries, and cloud NoSQL solutions.',
    skills: [
      { name: 'MySQL', level: 'Intermediate', percentage: 80 },
      { name: 'SQL', level: 'Intermediate', percentage: 82 },
      { name: 'Firebase Firestore', level: 'Intermediate', percentage: 75 }
    ]
  },
  {
    category: 'Core Computer Science',
    description: 'Theoretical fundamentals for robust computer engineering.',
    skills: [
      { name: 'Data Structures & Algorithms', level: 'Core Focus', percentage: 82 },
      { name: 'DBMS', level: 'Academic Core', percentage: 80 },
      { name: 'Computer Networks', level: 'Academic Core', percentage: 78 },
      { name: 'Operating Systems', level: 'Academic Core', percentage: 76 },
      { name: 'Object-Oriented Programming', level: 'Proficient', percentage: 84 }
    ]
  },
  {
    category: 'AI & Machine Learning',
    description: 'Specialized techniques, vision pipelines, and generative models.',
    skills: [
      { name: 'Python for AI/ML', level: 'Core Focus', percentage: 82 },
      { name: 'OpenCV', level: 'Practical Focus', percentage: 75 },
      { name: 'Generative AI Concepts', level: 'Exploration & Building', percentage: 78 },
      { name: 'Computer Vision Basics', level: 'Practical Focus', percentage: 72 }
    ]
  },
  {
    category: 'Tools & Ecosystem',
    description: 'Developer environments, version control, and design tooling.',
    skills: [
      { name: 'Git & GitHub', level: 'Daily Driver', percentage: 88 },
      { name: 'VS Code', level: 'Daily Driver', percentage: 92 },
      { name: 'Figma', level: 'UI Prototyping', percentage: 75 },
      { name: 'Capacitor / Mobile', level: 'App Build Integration', percentage: 70 }
    ]
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'hackathon-1',
    title: 'College Technical Hackathon Participant',
    category: 'Hackathon',
    organization: 'Bannari Amman Institute of Technology',
    date: '2024 - 2025',
    description: 'Built rapid AI prototype solutions under strict deadlines, collaborating with peer developers to present working MVP demos.',
    badgeText: 'Hackathons'
  },
  {
    id: 'cert-python',
    title: 'Python Programming & Data Science Foundation',
    category: 'Certification',
    organization: 'Technical Certifications',
    date: '2024',
    description: 'Completed comprehensive coursework in Python fundamentals, object-oriented programming, data structures, and algorithmic logic.',
    badgeText: 'Certification'
  },
  {
    id: 'workshop-ai',
    title: 'AI & Computer Vision Hands-On Workshop',
    category: 'Workshop',
    organization: 'Department of IT, BIT',
    date: '2024',
    description: 'Gained practical experience with image processing techniques using OpenCV and foundational Machine Learning models.',
    badgeText: 'Workshop'
  },
  {
    id: 'academic-merit',
    title: 'Consistent Academic Excellence in B.Tech IT',
    category: 'Academic',
    organization: 'Bannari Amman Institute of Technology',
    date: '2023 - Present',
    description: 'Maintained strong academic standing across core CS subjects including DSA, DBMS, Networks, and Software Engineering.',
    badgeText: 'Academic'
  },
  {
    id: 'coding-practice',
    title: 'Active Algorithmic Problem Solver',
    category: 'Coding',
    organization: 'LeetCode & Platforms',
    date: 'Ongoing',
    description: 'Regularly solving Data Structures & Algorithms problems to sharpen analytical thinking and coding efficiency.',
    badgeText: 'Problem Solving'
  }
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: 'bit',
    institution: 'Bannari Amman Institute of Technology',
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Information Technology',
    period: '2023 - 2027',
    status: '3rd Year Student (Enrolled)',
    grade: 'Good Academic Standing',
    highlights: [
      'Focusing on Artificial Intelligence, Machine Learning, and Full-Stack App Engineering',
      'Active participant in technical symposiums, hackathons, and departmental projects',
      'Core coursework: Data Structures, DBMS, Computer Networks, OS, OOP with Java/C++'
    ],
    isCurrent: true
  },
  {
    id: 'hsc',
    institution: 'Buds Matric Higher Secondary School Oddanchatram',
    degree: 'Higher Secondary Education (HSC / Grade 12)',
    field: 'Computer Science / Mathematics',
    period: '2021 - 2023',
    status: 'Completed',
    grade: '[Grade / Percentage Placeholder]',
    highlights: [
      'Focused on Computer Science, Mathematics, Physics, and Chemistry',
      'Developed early passion for software programming and logic building'
    ],
    isCurrent: false
  },
  {
    id: 'sslc',
    institution: 'Akshaya Academy CBSE School Oddanchatram',
    degree: 'Secondary School Leaving Certificate (SSLC / Grade 10)',
    field: 'General Education',
    period: '2020 - 2021',
    status: 'Completed',
    grade: '[Percentage Placeholder]',
    highlights: [
      'Strong academic foundation in science, mathematics, and analytical reasoning'
    ],
    isCurrent: false
  }
];

export const CODING_STATS: CodingStats = {
  leetcode: {
    username: 'rithikraj-a',
    ranking: 'Top Student Performer',
    totalSolved: 60, // realistic representation
    easy: 30,
    medium:27,
    hard: 3,
    acceptanceRate: '68.5%'
  },
  github: {
    username: 'rithikraj-a',
    totalRepos: 11,
    contributionsThisYear: 340,
    starsEarned: 24,
    topLanguages: ['Python', 'JavaScript', 'C++', 'Java', 'HTML/CSS']
  }
};
