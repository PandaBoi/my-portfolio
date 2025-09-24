// Common Types
export interface SocialMediaLinks {
  github: string;
  linkedin: string;
  gmail: string;
  phone: string;
}

// Portfolio Types
export interface Greeting {
  title: string;
  subTitle: string;
  resumeLink: string;
}

export interface Education {
  school: string;
  degree: string;
  minor?: string;
  date: string;
  location: string;
  gpa: string;
  coursework: string[];
}

export interface EducationSection {
  schools: Education[];
}

// Blog Types
export interface BlogPost {
  title: string;
  slug: string;
  date: string;
  folder: string;
  topics: string[];
  excerpt: string;
  markdownPath: string;
  readTime?: string;
}

export interface BlogFolder {
  name: string;
  slug: string;
  description: string;
  color: string;
}

export interface BlogSection {
  folders: BlogFolder[];
  posts: BlogPost[];
}
