export const projects = [
  {
    id: 1,
    slug: 'pricepilot-ai',
    title: 'PricePilot AI — Smart Shopping Management System',
    category: 'AI',
    shortDescription:
      'AI-powered shopping assistant featuring multi-retailer price comparison, historical price analysis, and personalized buy-now-or-wait recommendations.',
    longDescription:
      'Developed an AI-based smart shopping management system featuring product search, multi-retailer price comparison, price tracking, historical price analysis, and personalized buy-now-or-wait recommendations. Also includes shopping budget and expense management, wishlist tracking, and a Better Configuration Finder to help users identify better-value product alternatives.',
    techStack: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Firebase Authentication'],
    image: '/pricepilot.jpg',
    features: [
      'Product search and multi-retailer price comparison across e-commerce platforms',
      'Automated price tracking and historical price analysis with buy-now-or-wait recommendations',
      'Shopping budget and expense management with wishlist tracking',
      'Better Configuration Finder to surface higher-value product alternatives',
      'Secure user authentication powered by Firebase Authentication and MongoDB Atlas persistence',
    ],
    githubUrl: 'https://github.com/parthbansal007/PricePilot',
    // TODO: Add live demo deployment URL once public hosting URL is confirmed
    liveDemoUrl: 'https://pricepilot-zr6n.onrender.com',
  },
  {
    id: 2,
    slug: 'health-hub-pro',
    title: 'Health Hub Pro — Healthcare Companion',
    category: 'Web',
    shortDescription:
      'Full-stack healthcare companion platform for symptom input, health insights, medication guidance, and health data processing.',
    longDescription:
      'Building a full-stack healthcare companion web application for symptom input, health insights, and medication guidance. Focused on developing scalable backend APIs with Node.js and Express.js and integrating database functionality for reliable health data processing alongside a responsive React.js interface.',
    techStack: ['Node.js', 'Express.js', 'React.js', 'JavaScript', 'HTML', 'CSS'],
    image: '/healthhubpro.jpg',
    features: [
      'Symptom input workflow generating structured health insights',
      'Medication guidance and health tracking features',
      'Backend REST APIs built with Node.js and Express.js',
      'Database integration for storing and processing health data',
      'Responsive user interface built with React.js, HTML, and CSS',
    ],
    githubUrl: 'https://github.com/parthbansal007/Health-Hub-Pro',
    liveDemoUrl: 'https://health-hub-pro-nine.vercel.app/',
  },
  {
    id: 3,
    slug: 'ai-debug-prioritization-agent',
    title: 'AI Debug Prioritization Agent (RTL Verification)',
    category: 'AI',
    shortDescription:
      'RTL verification and ML debug prioritization agent using XGBoost and SHAP, built during the SanDisk Hackathon.',
    longDescription:
      'Developed RTL verification modules for digital hardware components during the SanDisk Hackathon at VIT Vellore. Implemented testbenches and simulation-based verification to validate hardware design functionality, paired with XGBoost ranking and SHAP explainability to prioritize critical debug failures.',
    techStack: ['Python', 'XGBoost', 'SHAP'],
    image: '/logs.jpg',
    features: [
      'RTL verification modules for digital hardware components',
      'Testbenches and simulation-based verification to validate hardware design functionality',
      'XGBoost model ranking failure severity and debug priority',
      'SHAP explainability providing transparent feature attribution for triage decisions',
    ],
    githubUrl: 'https://github.com/swordboom/rtl-verification',
    liveDemoUrl: '',
  },
  {
    id: 4,
    slug: 'tic-tac-toe-unbeatable-ai',
    title: 'Tic-Tac-Toe Game with Unbeatable AI',
    category: 'Web',
    shortDescription:
      'Designed and implemented a browser-based Tic-Tac-Toe game with an intuitive user interface and smooth gameplay experience.',
    longDescription:
      'Designed and implemented a browser-based Tic-Tac-Toe game with an intuitive user interface and smooth gameplay experience. The project focuses on DOM manipulation, state management, and efficient game logic to provide accurate move tracking, winner evaluation, and seamless replay functionality with an unbeatable Minimax algorithm.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    image: '/tic tac toe image.jpg',
    features: [
      'Unbeatable AI mode powered by the Minimax decision algorithm',
      'Interactive 2-player local pass-and-play mode',
      'Dynamic move history and win/draw streak counter',
      'Responsive board design with animated winning strike line',
      'Instant game restart and state reset controls',
    ],
    githubUrl: 'https://github.com/parthbansal007/Tic-Tac-Toe-Game',
    liveDemoUrl: 'https://play-tic-tac-toe-online.vercel.app/',
  },
];

export default projects;

