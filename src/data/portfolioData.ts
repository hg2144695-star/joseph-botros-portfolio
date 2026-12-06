import type { PortfolioViewModel } from '../types/portfolio';

export const portfolioData: PortfolioViewModel = {
  profile: {
    fullName: 'Joseph Botros',
    shortBrand: 'Botros',
    primaryTitle: 'AI Engineer',
    secondaryTitle: 'Competitive Programmer',
    yearLabel: '2026',
    university: 'Lotus University · Computer Science & AI',
    location: 'Abu-Qurqas, Minya, Egypt',
    availability: 'Open to AI / ML / Data Science internships & entry-level roles',
    introBio:
      'Computer Science and AI student at Lotus University. I build machine learning models and data analyses in Python, lead a technical team, and teach programming.',
    bioHeadline:
      'I’m Joseph Botros, a Computer Science and AI student at Lotus University building machine learning models and data analyses in Python.',
    bioParagraphOne:
      'I work across Python, C++, C#, SQL, and machine learning tools including Scikit-learn, TensorFlow, NumPy, Pandas, and Power BI — turning raw datasets into clear insights and predictive models.',
    bioParagraphTwo:
      'Beyond individual projects, I lead the technical team at NOVERA University Community and serve as Vice Leader & Instructor at ICPC LUM Community, mentoring students in programming and problem solving.',
    statementHeadline: 'From raw data to intelligent systems.',
    statementSubcopy:
      'Machine learning pipelines, exploratory data analysis, competitive programming foundations, and full-stack curiosity.',
    portraitUrl: '/src/assets/images/joseph_hero.jpeg',
    portraitAlt: 'Portrait of Joseph Botros',
    resumeUrl:
      'https://drive.google.com/file/d/1Hq1JsHxfKMdYTk29j5BH4MZnMVwR6iG6/view?usp=sharing',
    email: 'josephbotroslll@gmail.com',
    web3FormsAccessKey: '5bc41b18-82ed-405a-bc8e-2f1d1023ed0f',
    phone: '+20 127 552 9550',
    githubUrl: 'https://github.com/JosephBotros47',
    githubLabel: 'github.com/JosephBotros47',
    linkedInUrl: 'https://www.linkedin.com/in/joseph-ai-engineer',
    linkedInLabel: 'linkedin.com/in/joseph-ai-engineer',
  },

  waveDescriptors: [
    { id: 'w1', label: 'AI Engineer', progressThreshold: 0.14 },
    { id: 'w2', label: 'Competitive Programmer', progressThreshold: 0.34 },
    { id: 'w3', label: 'Python & ML', progressThreshold: 0.54 },
    { id: 'w4', label: 'Data Analysis', progressThreshold: 0.74 },
    { id: 'w5', label: 'Technical Leader', progressThreshold: 0.92 },
  ],

  skillGroups: [
    {
      id: 'languages',
      indexNumber: '01',
      title: 'Programming Languages',
      items: ['Python', 'C++', 'C#', 'HTML', 'CSS', 'JavaScript'],
    },
    {
      id: 'foundations',
      indexNumber: '02',
      title: 'CS Foundations',
      items: [
        'Data structures and algorithms',
        'Object-oriented programming',
        'Problem solving',
        'SQL',
        'Git and GitHub',
      ],
    },
    {
      id: 'data-ai',
      indexNumber: '03',
      title: 'Data and AI',
      items: [
        'NumPy',
        'Pandas',
        'Matplotlib',
        'Seaborn',
        'Scikit-learn',
        'TensorFlow',
        'Neural networks',
        'Power BI',
      ],
    },
  ],

  allSkillsMarquee: [
    'Python',
    'C++',
    'C#',
    'SQL',
    'JavaScript',
    'NumPy',
    'Pandas',
    'Scikit-learn',
    'TensorFlow',
    'Neural Networks',
    'Matplotlib',
    'Seaborn',
    'Power BI',
    'Data Structures & Algorithms',
    'Git & GitHub',
  ],

  projects: [
    {
      id: 'ecommerce-analysis',
      indexNumber: '01',
      title: 'E-Commerce Data Analysis',
      category: 'Python · Exploratory Data Analysis',
      description:
        'Explores, cleans, and analyzes an e-commerce transaction dataset to find customer demographics, product preferences, payment methods, and buying trends over the years.',
      tags: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
      githubUrl: 'https://github.com/JosephBotros47/E-Commerce_Data-Analysis-Project',
      artworkUrl: '/src/assets/images/domain_genai_visual_1796422599639.jpg',
      artworkAlt: 'Abstract layered dark glass geometry representing data patterns',
    },
    {
      id: 'fifa-world-cup',
      indexNumber: '02',
      title: 'FIFA World Cup Data Analysis',
      category: 'Python · Statistical Storytelling',
      description:
        'Cleans and analyzes every World Cup from 1930 to 2022 to show champions, host countries, goal-scoring trends, and match statistics.',
      tags: ['Python', 'Pandas', 'EDA', 'Visualization'],
      githubUrl: 'https://github.com/JosephBotros47/FIFA-World-cup-analysis-Project',
      artworkUrl: '/src/assets/images/domain_cv_visual_1796422600421.jpg',
      artworkAlt: 'Geometric prism grid representing historical sports data analysis',
    },
    {
      id: 'power-bi-dashboard',
      indexNumber: '03',
      title: 'Power BI Dashboard',
      category: 'Business Intelligence · Visualization',
      description:
        'Turns raw data into an interactive dashboard so users can explore the data and track key metrics.',
      tags: ['Power BI', 'Data visualization'],
      githubUrl: 'https://github.com/JosephBotros47/Bower-Bi-data-visualization-Dashboard',
      artworkUrl: '/src/assets/images/domain_fullstack_visual_1796422600623.jpg',
      artworkAlt: 'Modular grid plates representing interactive dashboard metrics',
    },
  ],

  experiences: [
    {
      id: 'novera-tech-head',
      indexNumber: '01',
      period: '2026 – Present',
      organization: 'NOVERA University Community',
      role: 'Technical Head',
      bullets: [
        'Lead and manage the technical team.',
        'Guide team members and oversee technical work.',
      ],
      tag: 'Leadership',
    },
    {
      id: 'icpc-lum-vice-leader',
      indexNumber: '02',
      period: 'August 2025 – Present',
      organization: 'ICPC LUM Community, Lotus University',
      role: 'Vice Leader and Instructor',
      bullets: [
        'Coordinate members and activities as Vice Leader.',
        'Teach and mentor members in programming and problem solving.',
      ],
      tag: 'Mentorship & Teaching',
    },
  ],

  certificates: [
    {
      id: 'cisco-py-1',
      title: 'Python Essentials 1',
      issuer: 'Cisco',
      category: 'data',
      url: 'https://drive.google.com/file/d/1PjIZUg2R6udnwdUkPB699jNuugFCMIYj/view?usp=drive_link',
    },
    {
      id: 'cisco-py-2',
      title: 'Python Essentials 2',
      issuer: 'Cisco',
      category: 'data',
      url: 'https://drive.google.com/file/d/1Poo85QSAsn9c67ZvYrpGs9wGijMDIrUc/view?usp=drive_link',
    },
    {
      id: 'ibm-py-ds',
      title: 'Python for Data Science',
      issuer: 'IBM',
      category: 'data',
      url: 'https://drive.google.com/file/d/1pAq6GeW3ioeVy9ECbwPE_I7nfH13ztIM/view?usp=drive_link',
    },
    {
      id: 'fcc-da-py',
      title: 'Data Analysis with Python',
      issuer: 'freeCodeCamp',
      category: 'data',
      url: 'https://drive.google.com/file/d/107RymQ1J_F64w7o4WJPxwNYbOL1146WE/view?usp=sharing',
    },
    {
      id: 'icpc-ecpc-2025',
      title: 'ECPC 2025',
      issuer: 'ICPC',
      category: 'data',
      url: 'https://drive.google.com/file/d/1s2SOjHYyUO0hXE9n7mzP_C-u16Dih2Wa/view?usp=sharing',
    },
    {
      id: 'icpc-ecpc-2026',
      title: 'ECPC 2026',
      issuer: 'ICPC',
      category: 'data',
      url: 'https://drive.google.com/file/d/1tpePoetpfoDHSRUDFNkXCuERTbdd-Xs5/view?usp=sharing',
    },
    {
      id: 'ai-learning-ml',
      title: 'Machine Learning Specialization',
      issuer: 'ai.learning',
      category: 'ai',
      url: 'https://drive.google.com/file/d/1ex2hi2pqrtwz4QDAlSFMT-I6PpaxtFHs/view?usp=sharing',
    },
    {
      id: 'datacamp-ds',
      title: 'Associate Data Scientist in Python',
      issuer: 'DataCamp',
      category: 'data',
    },
    {
      id: 'nti-ai-ambassadors',
      title: 'AI Ambassadors',
      issuer: 'NTI, National Telecommunication Institute',
      category: 'ai',
    },
  ],
};
