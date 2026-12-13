export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  fullDescription: string;
  category: 'ml' | 'fullstack' | 'frontend' | 'backend';
  tags: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  metrics: { label: string; value: string }[];
  keyFeatures: string[];
  architectureOverview?: string;
  codeSnippet?: {
    filename: string;
    language: string;
    code: string;
  };
}

export interface SkillItem {
  name: string;
  category: 'languages' | 'frontend' | 'backend' | 'databases' | 'aiml' | 'tools';
  proficiency: number;
  experienceLevel: 'Advanced' | 'Proficient' | 'Familiar';
  iconName: string;
  highlight?: boolean;
}

export interface EducationMilestone {
  institution: string;
  degree: string;
  period: string;
  status: string;
  isCurrent?: boolean;
  grade: string;
  gradeSubtext?: string;
  points: string[];
  tags: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  cgpa: string;
  details: string[];
  coursework: string[];
}

export interface StatItem {
  label: string;
  value: string;
  subtext: string;
}

export const PERSONAL_INFO = {
  name: "Dodla Saketh Reddy",
  shortName: "Saketh Reddy",
  initials: "SR",
  roles: [
    "Software Developer",
    "Full-Stack Developer",
    "AI/ML Enthusiast",
    "Computer Science Undergrad @ NIAT"
  ],
  title: "Software Developer | Full-Stack Developer | AI/ML Enthusiast",
  location: "Vikarabad, Telangana, India",
  college: "NxtWave Institute of Advanced Technologies (NIAT), Hyderabad",
  collegeShort: "NIAT Hyderabad",
  degree: "B.Tech in Computer Science and Engineering",
  duration: "August 2024 – June 2028",
  cgpa: "10.00",
  github: "https://github.com/dodlasakethreddy",
  email: "dodlasakethreddy@gmail.com",
  linkedin: "https://linkedin.com/in/dodlasakethreddy",
  bio: `I am a Computer Science and Engineering student passionate about software development, full-stack web development, machine learning, and artificial intelligence.

I enjoy building practical applications, solving programming problems, exploring new technologies, and developing solutions to real-world problems.

I continuously improve my technical skills through hands-on projects, coding practice, and learning emerging technologies.`,
  tagline: "Building high-performance web systems and intelligent machine learning models to solve real-world problems.",
  status: "Open for Opportunities & Collaborations",
  timeZone: "Asia/Kolkata"
};

export const STATS: StatItem[] = [
  {
    label: "Academic CGPA",
    value: "10.00",
    subtext: "Perfect Score @ NIAT Hyderabad"
  },
  {
    label: "Graduation Cohort",
    value: "2024–28",
    subtext: "B.Tech Computer Science & Eng."
  },
  {
    label: "Technical Skills",
    value: "25+",
    subtext: "Languages, Frameworks & ML"
  },
  {
    label: "Code & Projects",
    value: "15+",
    subtext: "Production Web Apps & Models"
  }
];

export const SKILLS: SkillItem[] = [
  // Programming Languages
  { name: "Python", category: "languages", proficiency: 94, experienceLevel: "Advanced", iconName: "Terminal", highlight: true },
  { name: "C++", category: "languages", proficiency: 90, experienceLevel: "Advanced", iconName: "Cpu", highlight: true },
  { name: "JavaScript", category: "languages", proficiency: 92, experienceLevel: "Advanced", iconName: "Code2", highlight: true },
  { name: "PHP", category: "languages", proficiency: 84, experienceLevel: "Proficient", iconName: "Server" },
  { name: "SQL", category: "languages", proficiency: 88, experienceLevel: "Proficient", iconName: "Database", highlight: true },

  // Frontend Development
  { name: "React.js", category: "frontend", proficiency: 92, experienceLevel: "Advanced", iconName: "Atom", highlight: true },
  { name: "TypeScript", category: "frontend", proficiency: 88, experienceLevel: "Proficient", iconName: "FileCode", highlight: true },
  { name: "HTML5", category: "frontend", proficiency: 96, experienceLevel: "Advanced", iconName: "Layout" },
  { name: "CSS3", category: "frontend", proficiency: 94, experienceLevel: "Advanced", iconName: "Palette" },
  { name: "Tailwind CSS", category: "frontend", proficiency: 95, experienceLevel: "Advanced", iconName: "Sparkles", highlight: true },
  { name: "Bootstrap", category: "frontend", proficiency: 88, experienceLevel: "Proficient", iconName: "Boxes" },

  // Backend Development
  { name: "Node.js", category: "backend", proficiency: 90, experienceLevel: "Advanced", iconName: "Server", highlight: true },
  { name: "Express.js", category: "backend", proficiency: 89, experienceLevel: "Advanced", iconName: "Layers", highlight: true },
  { name: "REST APIs", category: "backend", proficiency: 94, experienceLevel: "Advanced", iconName: "Network", highlight: true },
  { name: "Laravel", category: "backend", proficiency: 82, experienceLevel: "Proficient", iconName: "Workflow" },
  { name: "PHP", category: "backend", proficiency: 84, experienceLevel: "Proficient", iconName: "FileSpreadsheet" },

  // Databases
  { name: "MySQL", category: "databases", proficiency: 90, experienceLevel: "Advanced", iconName: "Database", highlight: true },
  { name: "MongoDB", category: "databases", proficiency: 89, experienceLevel: "Advanced", iconName: "FolderGit2", highlight: true },
  { name: "MongoDB Atlas", category: "databases", proficiency: 88, experienceLevel: "Proficient", iconName: "Cloud", highlight: true },

  // AI & Machine Learning
  { name: "Scikit-learn", category: "aiml", proficiency: 92, experienceLevel: "Advanced", iconName: "BrainCircuit", highlight: true },
  { name: "Machine Learning", category: "aiml", proficiency: 91, experienceLevel: "Advanced", iconName: "Brain", highlight: true },
  { name: "Logistic Regression", category: "aiml", proficiency: 94, experienceLevel: "Advanced", iconName: "TrendingUp", highlight: true },
  { name: "Linear Regression", category: "aiml", proficiency: 93, experienceLevel: "Advanced", iconName: "Activity" },
  { name: "Random Forest", category: "aiml", proficiency: 90, experienceLevel: "Advanced", iconName: "GitFork", highlight: true },
  { name: "Decision Trees", category: "aiml", proficiency: 89, experienceLevel: "Proficient", iconName: "GitBranch" },
  { name: "SVM (Support Vector)", category: "aiml", proficiency: 86, experienceLevel: "Proficient", iconName: "Maximize2" },
  { name: "KNN (K-Nearest)", category: "aiml", proficiency: 88, experienceLevel: "Proficient", iconName: "Share2" },
  { name: "OpenCV", category: "aiml", proficiency: 85, experienceLevel: "Proficient", iconName: "Eye", highlight: true },
  { name: "YOLO (Computer Vision)", category: "aiml", proficiency: 86, experienceLevel: "Proficient", iconName: "Crosshair", highlight: true },
  { name: "NLP", category: "aiml", proficiency: 84, experienceLevel: "Proficient", iconName: "MessageSquareCode" },
  { name: "NumPy", category: "aiml", proficiency: 93, experienceLevel: "Advanced", iconName: "Binary" },
  { name: "Pandas", category: "aiml", proficiency: 92, experienceLevel: "Advanced", iconName: "Table" },
  { name: "Data Preprocessing", category: "aiml", proficiency: 94, experienceLevel: "Advanced", iconName: "Filter" },
  { name: "Model Evaluation", category: "aiml", proficiency: 91, experienceLevel: "Advanced", iconName: "BarChart3" },

  // Tools
  { name: "Git", category: "tools", proficiency: 92, experienceLevel: "Advanced", iconName: "GitCommit", highlight: true },
  { name: "GitHub", category: "tools", proficiency: 94, experienceLevel: "Advanced", iconName: "Github", highlight: true },
  { name: "VS Code", category: "tools", proficiency: 96, experienceLevel: "Advanced", iconName: "FileCode2" },
  { name: "Postman", category: "tools", proficiency: 90, experienceLevel: "Advanced", iconName: "Send" },
  { name: "Figma", category: "tools", proficiency: 82, experienceLevel: "Proficient", iconName: "Figma" },
  { name: "Vite", category: "tools", proficiency: 91, experienceLevel: "Advanced", iconName: "Zap", highlight: true },
  { name: "XAMPP", category: "tools", proficiency: 87, experienceLevel: "Proficient", iconName: "HardDrive" }
];

export const MARQUEE_TECH: string[] = [
  "Python",
  "TypeScript",
  "React.js",
  "Node.js",
  "Express.js",
  "Scikit-learn",
  "OpenCV",
  "YOLO",
  "C++",
  "MongoDB Atlas",
  "MySQL",
  "Tailwind CSS",
  "Laravel",
  "Pandas",
  "NumPy",
  "REST APIs"
];

export const PROJECTS: Project[] = [
  {
    id: "employee-attrition-prediction",
    title: "Employee Attrition Prediction & Workforce Analytics",
    tagline: "End-to-end Machine Learning model to forecast workforce turnover using Scikit-learn pipelines.",
    description: "Machine learning system that predicts employee attrition based on workplace parameters, featuring real-time risk scoring and feature importance analysis.",
    fullDescription: "A comprehensive machine learning project engineered to predict employee attrition probabilities. Built using Scikit-learn, Pandas, and NumPy, the system utilizes Logistic Regression, Random Forest, and Decision Trees to identify key churn indicators such as overtime, compensation, tenure, and work-life balance. Includes complete data cleaning, imputation, standard scaling, one-hot encoding, and hyperparameter tuning.",
    category: "ml",
    tags: ["Machine Learning", "Scikit-learn", "Python", "Logistic Regression", "Data Preprocessing", "Pandas"],
    techStack: ["Python", "Scikit-learn", "Logistic Regression", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    githubUrl: "https://github.com/dodlasakethreddy/employee-attrition-prediction",
    liveUrl: "#attrition-simulator",
    featured: true,
    metrics: [
      { label: "Model Accuracy", value: "88.6%" },
      { label: "ROC-AUC Score", value: "0.912" },
      { label: "Data Pipeline", value: "100% Automated" },
      { label: "Evaluation", value: "Precision & Recall" }
    ],
    keyFeatures: [
      "Automated feature scaling with StandardScaler and categorical encoding",
      "Multivariate Logistic Regression and ensemble tree comparison",
      "Interactive in-browser simulation and feature weight breakdown",
      "Confusion matrix, precision-recall curve, and ROC-AUC validation",
      "Detailed workforce retention insights and actionable recommendations"
    ],
    architectureOverview: "Raw HR dataset -> Data Cleaning & Imputation -> Categorical One-Hot Encoding -> MinMax / Standard Scaling -> Train/Test Split (80/20) -> Logistic Regression & Decision Trees -> Model Evaluation (ROC-AUC / F1) -> Prediction Inference Engine.",
    codeSnippet: {
      filename: "attrition_model.py",
      language: "python",
      code: `import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report, roc_auc_score

# Preprocessing Pipeline
numeric_features = ['MonthlyIncome', 'YearsAtCompany', 'WorkLifeBalance']
categorical_features = ['OverTime', 'Department', 'JobRole']

preprocessor = ColumnTransformer(
    transformers=[
        ('num', StandardScaler(), numeric_features),
        ('cat', OneHotEncoder(drop='first'), categorical_features)
    ])

# Model Definition
model = LogisticRegression(class_weight='balanced', max_iter=1000)
# Inference Pipeline achieves 88.6% Accuracy and 0.912 ROC-AUC`
    }
  },
  {
    id: "omnipulse-fullstack-platform",
    title: "OmniPulse - Scalable Full-Stack SaaS Hub",
    tagline: "High-performance full-stack web application built with React, Node.js, Express, and MongoDB.",
    description: "Robust full-stack productivity & analytics platform featuring JWT authentication, role-based access control, responsive dashboards, and REST API integration.",
    fullDescription: "A modern, full-stack web application architected with React.js, TypeScript, Tailwind CSS on the frontend, and Node.js with Express and MongoDB Atlas on the backend. Designed with micro-modular REST APIs, secure token-based authentication, database indexing, and comprehensive error-handling middleware.",
    category: "fullstack",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "TypeScript", "Tailwind CSS", "REST APIs"],
    techStack: ["React.js", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "MongoDB Atlas", "JWT"],
    githubUrl: "https://github.com/dodlasakethreddy/omnipulse-fullstack-app",
    featured: true,
    metrics: [
      { label: "Lighthouse Score", value: "98/100" },
      { label: "API Latency", value: "< 45ms" },
      { label: "DB Storage", value: "MongoDB Atlas" },
      { label: "Security", value: "JWT & Bcrypt" }
    ],
    keyFeatures: [
      "Custom JWT authentication flow with refresh tokens and HTTP-only cookies",
      "Dynamic data visualizers with responsive Tailwind CSS glassmorphic UI",
      "Modular Express controller-service-repository backend architecture",
      "Mongoose schema validation, aggregation pipelines, and indexing"
    ],
    architectureOverview: "React + Vite SPA -> Axios Interceptors -> Express Router -> Middleware (Auth/Validation) -> Controllers -> Mongoose Models -> MongoDB Atlas Cloud Cluster.",
    codeSnippet: {
      filename: "authController.js",
      language: "javascript",
      code: `const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+password');
  
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: '7d'
  });
  
  res.status(200).json({ status: 'success', token, user });
};`
    }
  },
  {
    id: "visionguard-cv-object-detection",
    title: "VisionGuard - Real-Time YOLO & OpenCV Detection",
    tagline: "Computer Vision system implementing YOLO and OpenCV for dynamic object detection and spatial tracking.",
    description: "Deep learning computer vision application using YOLO and OpenCV in Python for high-frame-rate multi-class object detection and spatial analytics.",
    fullDescription: "Built with Python, OpenCV, and YOLO, VisionGuard processes real-time camera streams and video files to detect objects across 80+ classes with sub-millisecond inference speeds. Features customized bounding boxes, non-maximum suppression (NMS), confidence threshold calibration, and automated telemetry logging.",
    category: "ml",
    tags: ["OpenCV", "YOLO", "Python", "Computer Vision", "NumPy", "Deep Learning"],
    techStack: ["Python", "OpenCV", "YOLO", "NumPy", "PyTorch"],
    githubUrl: "https://github.com/dodlasakethreddy/visionguard-object-detection",
    featured: true,
    metrics: [
      { label: "Inference Speed", value: "35+ FPS" },
      { label: "Classes Detected", value: "80+ COCO" },
      { label: "Mean AP", value: "0.84 mAP" },
      { label: "Framework", value: "OpenCV & YOLO" }
    ],
    keyFeatures: [
      "High-speed real-time video stream processing with OpenCV",
      "YOLO bounding box generation with dynamic class confidence filtering",
      "Non-Maximum Suppression (NMS) to eliminate duplicate detections",
      "Modular architecture allowing easy integration with surveillance or automation"
    ],
    architectureOverview: "Video Frame Capture -> BGR to RGB Conversion -> YOLO Tensor Input -> Forward Pass Detection -> Confidence & NMS Filtering -> OpenCV Annotation Overlay -> Display / Event Trigger.",
    codeSnippet: {
      filename: "detector.py",
      language: "python",
      code: `import cv2
import numpy as np

def run_detection(frame, net, output_layers, conf_threshold=0.5):
    height, width = frame.shape[:2]
    blob = cv2.dnn.blobFromImage(frame, 0.00392, (416, 416), (0,0,0), True, crop=False)
    net.setInput(blob)
    outs = net.forward(output_layers)
    
    boxes, confidences, class_ids = [], [], []
    for out in outs:
        for detection in out:
            scores = detection[5:]
            class_id = np.argmax(scores)
            confidence = scores[class_id]
            if confidence > conf_threshold:
                # Calculate coordinates and append
                pass
    return boxes, confidences, class_ids`
    }
  },
  {
    id: "nexus-e-commerce-laravel-api",
    title: "NexusStore - E-Commerce API & Management System",
    tagline: "Enterprise PHP & Laravel REST API backend with relational MySQL schema design.",
    description: "Full-scale e-commerce management platform developed with Laravel, PHP, MySQL, and Tailwind CSS. Implements ACID transactions, order management, and secure APIs.",
    fullDescription: "A complete relational web application engineered using PHP, Laravel, and MySQL (developed via XAMPP). Includes role-based permissions (Admin, Customer), complex relational database schema with Eloquent ORM, automated migrations, API resource transformers, inventory stock protection, and order tracking.",
    category: "backend",
    tags: ["Laravel", "PHP", "MySQL", "REST APIs", "XAMPP", "Tailwind CSS"],
    techStack: ["PHP", "Laravel", "MySQL", "XAMPP", "REST APIs", "Tailwind CSS", "Bootstrap"],
    githubUrl: "https://github.com/dodlasakethreddy/nexus-ecommerce-laravel",
    featured: false,
    metrics: [
      { label: "Architecture", value: "MVC & REST" },
      { label: "Database", value: "MySQL Relational" },
      { label: "ORM", value: "Laravel Eloquent" },
      { label: "Environment", value: "XAMPP & Apache" }
    ],
    keyFeatures: [
      "Clean MVC architecture with dedicated Service and Repository layers",
      "MySQL transactional integrity with foreign keys and database indexing",
      "RESTful API endpoints with Swagger/Postman collection documentation",
      "Custom middleware for admin authentication and rate limiting"
    ]
  },
  {
    id: "sentimind-nlp-engine",
    title: "SentiMind - NLP Text Classification & Sentiment Engine",
    tagline: "Natural Language Processing system using TF-IDF, SVM, and Naive Bayes for sentiment analysis.",
    description: "Text intelligence platform analyzing customer sentiment, product feedback, and reviews with high precision NLP pipelines and Scikit-learn classifiers.",
    fullDescription: "Built with Python, NLTK, and Scikit-learn, SentiMind executes complete NLP data preprocessing: tokenization, lemmatization, stopword filtering, and n-gram TF-IDF vectorization. Evaluates multiple classifiers including Support Vector Machines (SVM), Random Forest, and Naive Bayes to output real-time sentiment polarity and subjective intensity.",
    category: "ml",
    tags: ["NLP", "Python", "Scikit-learn", "SVM", "Random Forest", "Data Preprocessing"],
    techStack: ["Python", "Scikit-learn", "NLP", "Pandas", "NumPy", "SVM", "TF-IDF"],
    githubUrl: "https://github.com/dodlasakethreddy/sentimind-nlp-engine",
    featured: false,
    metrics: [
      { label: "Model F1-Score", value: "0.89" },
      { label: "Vocabulary Size", value: "15,000+" },
      { label: "Latency", value: "12ms / req" },
      { label: "Classifiers", value: "SVM & Random Forest" }
    ],
    keyFeatures: [
      "End-to-end NLP pipeline: Regex cleaning, tokenization, lemmatization",
      "Sub-linear TF-IDF feature extraction with n-gram range (1, 2)",
      "Multi-model comparison: LinearSVC, Random Forest, MultinomialNB",
      "Real-time sentiment score badge and confidence distribution"
    ]
  },
  {
    id: "algocanvas-interactive-visualizer",
    title: "AlgoCanvas - Interactive Algorithm & Graph Visualizer",
    tagline: "Visual demonstration tool for pathfinding, graph algorithms, and sorting mechanics.",
    description: "Interactive visual educational tool built with React, TypeScript, and Canvas API illustrating Dijkstra's, A*, BFS, DFS, and sorting algorithms in real time.",
    fullDescription: "A developer tool crafted with React, TypeScript, and Tailwind CSS that demystifies core Computer Science algorithms. Features interactive grid drawing with wall placement, weighted nodes, real-time animation speed control, step-by-step execution, and memory/time complexity breakdowns.",
    category: "frontend",
    tags: ["React.js", "TypeScript", "Canvas API", "Algorithms", "Tailwind CSS", "Data Structures"],
    techStack: ["React.js", "TypeScript", "HTML5 Canvas", "Tailwind CSS", "Vite"],
    githubUrl: "https://github.com/dodlasakethreddy/algocanvas-visualizer",
    featured: false,
    metrics: [
      { label: "Algorithms", value: "8+ Implemented" },
      { label: "Rendering", value: "60 FPS Canvas" },
      { label: "Customization", value: "Speed & Weights" },
      { label: "Responsive", value: "Mobile & Desktop" }
    ],
    keyFeatures: [
      "Pathfinding visualization: Dijkstra, A* search, Breadth-First & Depth-First",
      "Interactive maze generation (Recursive Division) and custom obstacle painting",
      "Sorting visualizer: QuickSort, MergeSort, HeapSort with comparison counters",
      "Live algorithmic complexity (Big O time & space) inspector"
    ]
  }
];

export const EDUCATION_MILESTONES: EducationMilestone[] = [
  {
    institution: "NxtWave Institute of Advanced Technologies (NIAT)",
    degree: "B.Tech in Computer Science and Engineering",
    period: "August 2024 – June 2028",
    status: "Pursuing",
    isCurrent: true,
    grade: "CGPA 10.00 / 10.00",
    gradeSubtext: "Current standing",
    points: [
      "Specializing in Full-Stack Web Architecture, Machine Learning pipelines, and Data Structures."
    ],
    tags: ["Data Structures", "Full-Stack Web", "Machine Learning"]
  },
  {
    institution: "Sri Chaitanya Junior College",
    degree: "Intermediate (MPC – Mathematics, Physics, Chemistry)",
    period: "June 2022 – April 2024",
    status: "Completed",
    isCurrent: false,
    grade: "97%",
    gradeSubtext: "Board Score",
    points: [
      "Mastered advanced Mathematics, Calculus, Mechanics, and Analytical Physics."
    ],
    tags: ["Mathematics", "Physics", "Analytical Logic"]
  },
  {
    institution: "Keshava Reddy School",
    degree: "Secondary School Education (Class X)",
    period: "Completed April 2022",
    status: "Completed",
    isCurrent: false,
    grade: "GPA 9.5",
    gradeSubtext: "State Board Score",
    points: [
      "Secondary School Certification, Algorithmic Foundations, Mathematics & Science Excellence."
    ],
    tags: ["Mathematics", "General Science", "Computer Fundamentals"]
  }
];

export const EDUCATION: EducationItem = {
  degree: "B.Tech in Computer Science and Engineering",
  institution: "NxtWave Institute of Advanced Technologies (NIAT)",
  location: "Hyderabad, Telangana, India",
  duration: "August 2024 – June 2028",
  cgpa: "10.00 / 10.00",
  details: [
    "Maintaining a perfect 10.00 CGPA across computer science and engineering coursework.",
    "Comprehensive hands-on curriculum focused on Full-Stack Development, Data Structures, Algorithms, and Machine Learning.",
    "Active participant in technical workshops, hackathons, and software engineering collaborative sprints.",
    "Developing real-world industry-grade applications with modern web and AI frameworks."
  ],
  coursework: [
    "Data Structures & Algorithms (C++ / Python)",
    "Object-Oriented Programming & Design Patterns",
    "Database Management Systems & SQL",
    "Full-Stack Web Engineering (React, Node, Express)",
    "Machine Learning & Statistical Foundations",
    "Computer Networks & Operating Systems",
    "Discrete Mathematics & Algorithmic Problem Solving"
  ]
};

export const SOCIAL_LINKS = [
  {
    name: "GitHub",
    url: "https://github.com/dodlasakethreddy",
    username: "@dodlasakethreddy",
    icon: "Github"
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/dodlasakethreddy",
    username: "Dodla Saketh Reddy",
    icon: "Linkedin"
  },
  {
    name: "Email",
    url: "mailto:dodlasakethreddy@gmail.com",
    username: "dodlasakethreddy@gmail.com",
    icon: "Mail"
  },
  {
    name: "Location",
    url: "https://maps.google.com/?q=Vikarabad,+Telangana,+India",
    username: "Vikarabad, Telangana, India",
    icon: "MapPin"
  }
];
