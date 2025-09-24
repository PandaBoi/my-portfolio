import type { SocialMediaLinks, Greeting, EducationSection } from '../types';

// Social Media Links
export const socialMediaLinks: SocialMediaLinks = {
  github: "https://github.com/rohanpanda001",
  linkedin: "https://www.linkedin.com/in/rohan-panda-14ba59138/",
  gmail: "mailto:rpanda@andrew.cmu.edu",
  phone: "tel:+14129889923"
};

// Hero Section
export const greeting: Greeting = {
  title: "Hi, I'm Rohan Panda",
  subTitle: "Machine Learning Engineer passionate about building intelligent systems that solve real-world problems. I specialize in GenAI, NLP, and MLOps with experience at Inworld.ai and Moveworks.",
  resumeLink: "https://drive.google.com/file/d/1O0Aw8Ym0mhQD_l7s-qT_bCHNGDZZnGT_/view?usp=sharing"
};

// Experience Section
export const experienceSection: {
  title: string;
  experiences: Array<{
    role: string;
    company: string;
    date: string;
    description: string[];
  }>;
} = {
  title: "Experience",
  experiences: [
    {
      role: "Machine Learning Engineer",
      company: "Inworld.ai",
      date: "Feb 2023 - Present",
      description: [
        "Designed and implemented GenAI algorithms, improving model performance by 10% through fine-tuning Mixtral and Llama models",
        "Developed and optimized 5+ evaluators for customer pain points, leading A/B testing initiatives",
        "Built a data management pipeline from scratch, accelerating model prototyping by 5x",
        "Enhanced multilingual performance by 20% using OpenAI and Llama comparisons",
        "Reduced inference time by 30% with custom Triton and Docker-based solutions"
      ]
    },
    {
      role: "Machine Learning Engineering Intern",
      company: "Moveworks",
      date: "May 2022 - August 2022",
      description: [
        "Established the first conversational query rewriter system for multi-turn user-bot conversations",
        "Experimented with SpanBERT-based coreference models, achieving 40% F1 score increase",
        "Developed conversational topic switching models achieving ~90% F1 score"
      ]
    }
  ]
};

// Education Section
export const educationSection: EducationSection = {
  schools: [
    {
      school: "Carnegie Mellon University",
      degree: "Master of Science in Computer Engineering | AI/ML Systems",
      date: "December 2022",
      location: "Pittsburgh, PA",
      gpa: "4.0/4.0",
      coursework: [
        "Deep Learning",
        "Advanced Natural Language Processing",
        "Visual Learning and Recognition",
        "Machine Learning for Signal Processing",
        "Speech Recognition and Understanding"
      ]
    },
    {
      school: "Birla Institute of Technology and Science, Pilani",
      degree: "Bachelor of Engineering in Electrical and Electronics Engineering",
      minor: "Minor in Data Science",
      date: "May 2021",
      location: "Hyderabad, India",
      gpa: "9.4/10.0",
      coursework: [
        "Machine Learning",
        "Neural Networks and Fuzzy Logic",
        "Data Science",
        "Data Mining",
        "Applied Statistical Methods"
      ]
    }
  ]
};

// Skills Section
export const skillsSection = {
  categories: {
    Programming: [
      "Python",
      "C++",
      "SQL",
      "Git"
    ],
    MLOps: [
      "Docker",
      "Kubernetes",
      "MLFlow",
      "Streamlit",
      "Google Cloud",
      "JupyterLab",
      "Grafana",
      "Jira"
    ],
    AITools: [
      "PyTorch",
      "TensorFlow",
      "numpy",
      "pandas",
      "scikit-learn",
      "OpenAI",
      "Hugging Face"
    ],
    AITechniques: [
      "GenAI",
      "LLMs",
      "Natural Language Processing",
      "Fine tuning",
      "Computer Vision",
      "Time Series Analysis",
      "Multi-modal Learning",
      "Prompt Engineering",
      "RAG"
    ]
  }
};

// Projects Section
export const projectsSection = {
  title: "Projects",
  projects: [
    {
      name: "Multi-Agent RAG System",
      description: "Built a multi-agent retrieval-augmented generation system using LangChain and OpenAI for intelligent document processing.",
      techStack: ["Python", "LangChain", "OpenAI", "ChromaDB", "FastAPI"],
      githubUrl: "https://github.com/rohanpanda001",
      liveUrl: ""
    },
    {
      name: "Real-time Emotion Detection",
      description: "Developed a real-time emotion detection system using computer vision and deep learning for video analysis.",
      techStack: ["Python", "OpenCV", "TensorFlow", "Keras", "Streamlit"],
      githubUrl: "https://github.com/rohanpanda001",
      liveUrl: ""
    },
    {
      name: "Neural Style Transfer",
      description: "Implemented neural style transfer using CNNs to blend artistic styles with content images.",
      techStack: ["Python", "PyTorch", "PIL", "Matplotlib"],
      githubUrl: "https://github.com/rohanpanda001",
      liveUrl: ""
    }
  ]
};
