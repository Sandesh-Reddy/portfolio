// ---------------------------------------------------------------------------
// Central content source for the portfolio.
// Every section pulls from here — update this file to update the site.
// ---------------------------------------------------------------------------

export const personalInfo = {
  name: "Kondreddy Nava Sandesh Reddy",
  shortName: "Sandesh Reddy",
  initials: "KNSR",
  location: "Hyderabad, Telangana, India",
  email: "sandesh111437@gmail.com",
  phone: "+91 63040 64337",
  linkedin: "https://www.linkedin.com/in/k-nava-sandesh-reddy-b4a208398/",
  github: "https://github.com/Sandesh-Reddy",
  resumeUrl: "/resume.pdf",
  roles: [
    "AI / ML Engineer",
    "Published Researcher",
    "Data Analyst",
    "Full-Stack Developer",
  ],
  tagline:
    "I build systems that turn noisy, real-world signals — audio, vitals, pixels, behaviour — into decisions people can trust.",
  summary:
    "Computer Science undergraduate at Vardhaman College of Engineering with a focus on machine learning, deep learning, computer vision and data analytics. My work spans recommendation systems, federated learning for healthcare, real-time computer vision and applied research — with two IEEE conference papers and a third manuscript in progress. I'm looking for research internships and software / ML engineering roles where I can take a problem from raw data to a working product.",
  availability: "Open to Summer 2026 research internships & SDE/ML roles",
} as const;

// ---------------------------------------------------------------------------
// Quick stats — shown as a "readout" strip in the About section
// ---------------------------------------------------------------------------
export const stats = [
  { label: "CGPA", value: "8.85", suffix: "/10", note: "8.89 through 5th sem" },
  { label: "IEEE Papers", value: "2", suffix: "", note: "+ 1 manuscript in progress" },
  { label: "ML / CV Projects", value: "4", suffix: "", note: "shipped end-to-end" },
  { label: "Certifications", value: "9", suffix: "", note: "AWS, Microsoft, Deloitte & more" },
] as const;

// ---------------------------------------------------------------------------
// Skills — grouped for the Skills section
// ---------------------------------------------------------------------------
export type SkillGroup = {
  title: string;
  description: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    description: "Core languages used across coursework, research and projects.",
    skills: ["Python", "Java", "C", "SQL"],
  },
  {
    title: "Machine Learning & Deep Learning",
    description: "Model development, training and computer vision pipelines.",
    skills: [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "YOLOv8",
      "YOLACT",
      "Federated Learning",
      "Reinforcement Learning",
    ],
  },
  {
    title: "Data Analytics & Visualization",
    description: "Exploratory analysis, dashboards and statistical storytelling.",
    skills: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "Plotly"],
  },
  {
    title: "Web Development",
    description: "Building and serving interactive, full-stack applications.",
    skills: ["HTML", "CSS", "JavaScript", "JSP", "Servlets"],
  },
  {
    title: "Databases",
    description: "Relational data modeling and persistence.",
    skills: ["MySQL", "JDBC"],
  },
  {
    title: "Tools & Platforms",
    description: "Day-to-day development, deployment and documentation tooling.",
    skills: [
      "Git",
      "GitHub",
      "Linux (Ubuntu)",
      "AWS",
      "Jupyter Notebook",
      "Google Colab",
      "VS Code",
      "Apache Tomcat",
      "LaTeX",
    ],
  },
];

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------
export type Metric = { label: string; value: string };

export type Project = {
  slug: string;
  title: string;
  period: string;
  tagline: string;
  description: string[];
  tech: string[];
  metrics?: Metric[];
  links?: { label: string; href: string }[];
  featured: boolean;
  signal: "audio" | "vision" | "ecg" | "web";
  linkedPublication?: string; // slug into publications array
};

export const projects: Project[] = [
  {
    slug: "echosync",
    title: "EchoSync — Smart Audio Recommendation Engine",
    period: "Aug 2025 – Nov 2025",
    tagline:
      "A music recommender that listens to your voice — not just your playlist — to read emotion and context in real time.",
    description: [
      "Designed and built an AI-based music recommendation platform that analyzes vocal input (pitch, tone, MFCCs) alongside contextual user behaviour to infer mood.",
      "Built a hybrid recommendation engine combining collaborative filtering, content-based filtering, and contextual signals such as time of day, weather and listening history.",
      "Implemented a reinforcement-learning feedback loop so the model continuously improves personalization from user interactions.",
      "Reached 87% emotion-detection accuracy and 84% recommendation relevance while holding response latency to roughly 1.8 seconds.",
    ],
    tech: [
      "Python",
      "PyTorch",
      "TensorFlow",
      "Audio Signal Processing (MFCC)",
      "Collaborative Filtering",
      "Reinforcement Learning",
    ],
    metrics: [
      { label: "Emotion detection accuracy", value: "87%" },
      { label: "Recommendation relevance", value: "84%" },
      { label: "Response latency", value: "~1.8s" },
    ],
    links: [{ label: "View on GitHub", href: "https://github.com/Sandesh-Reddy" }],
    featured: true,
    signal: "audio",
    linkedPublication: "echosync-paper",
  },
  {
    slug: "waste-management-yolov8",
    title: "Waste Management Classification System",
    period: "Jan 2026 – Mar 2026",
    tagline:
      "Real-time computer vision that tells recyclable apart from non-recyclable waste, frame by frame.",
    description: [
      "Developed an AI-powered waste classification system using YOLOv8 instance segmentation for real-time detection of recyclable vs. non-recyclable items.",
      "Built and trained computer vision models with PyTorch and OpenCV on curated Roboflow datasets.",
      "Improved object identification accuracy to support practical smart-bin and smart-waste-management applications.",
    ],
    tech: ["YOLOv8", "PyTorch", "OpenCV", "Roboflow", "Instance Segmentation", "Computer Vision"],
    links: [{ label: "View on GitHub", href: "https://github.com/Sandesh-Reddy" }],
    featured: true,
    signal: "vision",
  },
  {
    slug: "federated-heart-disease",
    title: "Federated Learning-Based Heart Disease Prediction",
    period: "May 2025 – Jun 2025",
    tagline:
      "A privacy-preserving prediction framework that lets hospitals collaborate without sharing patient data.",
    description: [
      "Built a privacy-preserving healthcare prediction framework using federated learning, enabling multiple decentralized hospitals to train collaboratively without sharing sensitive patient data.",
      "Implemented concept-drift detection so the model adapts as patient health-data distributions evolve over time.",
      "Improved model robustness and accuracy while keeping all training fully decentralized.",
    ],
    tech: ["Federated Learning", "Concept Drift Detection", "Python", "Scikit-learn", "Healthcare ML"],
    links: [{ label: "View on GitHub", href: "https://github.com/Sandesh-Reddy" }],
    featured: true,
    signal: "ecg",
  },
  {
    slug: "crm-jsp",
    title: "Customer Relationship Management System",
    period: "Jan 2025 – Feb 2025",
    tagline:
      "A full-stack CRM for managing customer records — built from the ground up on Java's classic web stack.",
    description: [
      "Developed a web-based CRM application using JSP, Java Servlets, MySQL and Apache Tomcat.",
      "Enabled customer record management, retrieval and centralized data storage through an intuitive UI.",
      "Applied MVC principles and relational database design for a scalable, maintainable application structure.",
    ],
    tech: ["JSP", "Java Servlets", "MySQL", "JDBC", "Apache Tomcat", "MVC"],
    links: [{ label: "View on GitHub", href: "https://github.com/Sandesh-Reddy" }],
    featured: false,
    signal: "web",
  },
];

// ---------------------------------------------------------------------------
// Research & Publications
// ---------------------------------------------------------------------------
export type Publication = {
  slug: string;
  title: string;
  venue: string;
  date: string;
  status: "Published" | "In Progress";
  authors: string;
  description: string;
  citation: string;
};

export const publications: Publication[] = [
  {
    slug: "echosync-paper",
    title:
      "EchoSync: A Smart Audio Recommendation Engine Using Neural Vocal Mapping and Contextual Mood",
    venue: "IEEE 6th India Council International Subsections Conference (INDISCON) 2025",
    date: "2025",
    status: "Published",
    authors:
      "K. Nava Sandesh Reddy, Goturi Yashwanth Reddy, M. S. Y. K. G. Franzonia, C. Pradyumna Reddy, Desa Adithya, A. Sowmya",
    description:
      "First-author paper presenting EchoSync's neural vocal-mapping approach to mood detection and the hybrid recommendation architecture behind it.",
    citation:
      "Reddy, K. N. S., Reddy, G. Y., Franzonia, M. S. Y. K. G., Reddy, C. P., Adithya, D., & Sowmya, A. (2025). EchoSync: A Smart Audio Recommendation Engine Using Neural Vocal Mapping and Contextual Mood. 2025 IEEE 6th India Council International Subsections Conference (INDISCON), 1–6.",
  },
  {
    slug: "mtcnn-face-recognition",
    title:
      "Towards Safer Communities: Real-Time MTCNN-Based Face Recognition for Criminal and Missing Person Identification",
    venue: "IEEE 3rd International Conference on Advances in Computation, Communication and Information Technology (ICAICCIT) 2025",
    date: "Oct 2025",
    status: "Published",
    authors: "M. K. Tripathi, G. Deshmukh, K. N. S. Reddy, D. Adithya, G. Dhruv, G. Y. Reddy",
    description:
      "Co-authored paper on a real-time face-recognition pipeline built on MTCNN for identifying criminals and missing persons from live video.",
    citation:
      "Tripathi, M. K., Deshmukh, G., Reddy, K. N. S., Adithya, D., Dhruv, G., & Reddy, G. Y. (2025). Towards Safer Communities: Real-Time MTCNN-Based Face Recognition for Criminal and Missing Person Identification. Proc. of the 2025 3rd International Conference on Advances in Computation, Communication and Information Technology (ICAICCIT), 603–608.",
  },
  {
    slug: "schizophrenia-hybrid-nn",
    title: "Automatic Diagnosis of Schizophrenia using Hybrid Neural Networks: A Feature-Driven Study",
    venue: "Research Manuscript",
    date: "In Progress",
    status: "In Progress",
    authors:
      "K. Nava Sandesh Reddy, Goturi Yashwanth Reddy, M. S. Y. K. G. Franzonia, C. Pradyumna Reddy, Desa Adithya, Sanagala Vishwanath, Gudoori Dhruv",
    description:
      "First-author manuscript exploring hybrid neural-network architectures and feature engineering for automatic schizophrenia diagnosis from clinical signal data.",
    citation:
      "Reddy, K. N. S., Reddy, G. Y., Franzonia, M. S. Y. K. G., Reddy, C. P., Adithya, D., Vishwanath, S., & Dhruv, G. Automatic Diagnosis of Schizophrenia using Hybrid Neural Networks: A Feature-Driven Study. (Manuscript in progress.)",
  },
];

// ---------------------------------------------------------------------------
// Leadership & campus involvement (shown as a timeline)
// ---------------------------------------------------------------------------
export type TimelineItem = {
  title: string;
  org: string;
  period: string;
  description: string;
};

export const leadership: TimelineItem[] = [
  {
    title: "Organising Committee Member",
    org: "Model United Nations, Vardhaman College of Engineering",
    period: "Jun 2025 – Present",
    description:
      "Coordinated college-wide Model United Nations sessions and participant engagement across multiple committees.",
  },
  {
    title: "Core Member, Student Affairs Cell (SAC)",
    org: "Vardhaman College of Engineering",
    period: "2025",
    description:
      "Organized Festronix, the college's annual tech fest, managing logistics and cross-functional coordination for 1000+ participants.",
  },
  {
    title: "President",
    org: "Abhinaya Club",
    period: "2024 – 2025",
    description:
      "Led student teams, directed stage skits and cultural performances, and coordinated end-to-end event execution.",
  },
];

// ---------------------------------------------------------------------------
// Achievements
// ---------------------------------------------------------------------------
export type Achievement = {
  title: string;
  description: string;
  tag: string;
  highlight?: boolean;
};

export const achievements: Achievement[] = [
  {
    title: "Guinness World Records Certificate Holder",
    description:
      "Part of the record-setting expedition to Umling La Pass, Ladakh — the world's highest motorable road at 19,024 ft (5,798 m).",
    tag: "World Record",
    highlight: true,
  },
  {
    title: "2nd Place — National Sports & Games (Cricket)",
    description: "Placed 2nd nationally in cricket at the ICSE & ISC National Sports and Games.",
    tag: "Sports",
  },
  {
    title: "2nd Place — Chemistry Carnival",
    description: "Awarded 2nd place for a project on synthetic and non-synthetic polymers.",
    tag: "Academics",
  },
  {
    title: "Cambridge Linguaskill B2 (Advanced)",
    description: "Certified English proficiency at the Advanced (B2) level by Cambridge Assessment English.",
    tag: "Language",
  },
];

// ---------------------------------------------------------------------------
// Education timeline
// ---------------------------------------------------------------------------
export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  detail: string;
  coursework?: string[];
};

export const education: EducationItem[] = [
  {
    degree: "B.Tech, Computer Science & Engineering",
    institution: "Vardhaman College of Engineering (affiliated to JNTU Hyderabad), Hyderabad",
    period: "Aug 2023 – May 2027 (Expected)",
    detail: "CGPA: 8.85 / 10.0 overall · 8.89 / 10.0 through 5th semester",
    coursework: [
      "Data Structures & Algorithms",
      "Design & Analysis of Algorithms",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
      "Machine Learning",
      "Probability & Statistics",
      "Linear Algebra",
      "Ethical Hacking (Elective)",
    ],
  },
  {
    degree: "Intermediate (MPC), ISC",
    institution: "St. Joseph's Public School, Hyderabad",
    period: "2021 – 2023",
    detail: "84%",
  },
  {
    degree: "Secondary School Certificate, ICSE",
    institution: "St. Joseph's Public School, Hyderabad",
    period: "2021",
    detail: "88%",
  },
];

// ---------------------------------------------------------------------------
// Certifications
// ---------------------------------------------------------------------------
export type Certification = {
  title: string;
  issuer: string;
  category: "Cloud" | "AI & Data" | "Industry Simulation";
};

export const certifications: Certification[] = [
  { title: "Agentforce Specialist", issuer: "Salesforce", category: "AI & Data" },
  { title: "Cloud Foundations", issuer: "AWS Academy Graduate", category: "Cloud" },
  { title: "Data Engineering", issuer: "AWS Academy Graduate", category: "Cloud" },
  { title: "Generative AI Foundations", issuer: "upGrad & Microsoft", category: "AI & Data" },
  { title: "Software Development on SAP HANA", issuer: "Coursera (SkillUp)", category: "AI & Data" },
  { title: "Microsoft Azure SQL", issuer: "Coursera", category: "Cloud" },
  { title: "Introduction to Artificial Intelligence", issuer: "Coursera (IBM)", category: "AI & Data" },
  { title: "Data Analytics Job Simulation", issuer: "Deloitte", category: "Industry Simulation" },
  { title: "Cyber Security Job Simulation", issuer: "Deloitte", category: "Industry Simulation" },
];

// ---------------------------------------------------------------------------
// Languages
// ---------------------------------------------------------------------------
export const languages = [
  { name: "Telugu", level: "Native" },
  { name: "English", level: "Proficient" },
  { name: "Hindi", level: "Proficient" },
];

// ---------------------------------------------------------------------------
// Nav
// ---------------------------------------------------------------------------
export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Leadership", href: "#leadership" },
  { label: "Achievements", href: "#achievements" },
  { label: "Certifications", href: "#certifications" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
