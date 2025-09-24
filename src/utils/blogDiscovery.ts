import type { BlogFolder, BlogPost } from '../portfolio';

// Simple frontmatter parser that works in the browser
const parseFrontmatter = (content: string) => {
  const frontmatterRegex = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/;
  const match = content.match(frontmatterRegex);

  if (!match) {
    return { data: {}, content };
  }

  const frontmatterText = match[1];
  const markdownContent = match[2];

  // Simple YAML parser for our specific use case
  const data: any = {};
  const lines = frontmatterText.split('\n');

  for (const line of lines) {
    const colonIndex = line.indexOf(':');
    if (colonIndex === -1) continue;

    const key = line.substring(0, colonIndex).trim();
    let value: any = line.substring(colonIndex + 1).trim();

    // Remove quotes
    if ((value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }

    // Handle arrays
    if (value.startsWith('[') && value.endsWith(']')) {
      value = value.slice(1, -1).split(',').map((v: string) => v.trim().replace(/['"]/g, ''));
    }

    data[key] = value;
  }

  return { data, content: markdownContent };
};

// Define the blog folders structure
export const blogFolders: BlogFolder[] = [
  {
    name: "Machine Learning",
    slug: "machine-learning",
    description: "Deep dives into ML concepts, research, and implementations",
    color: "#4F46E5"
  },
  {
    name: "Projects",
    slug: "projects",
    description: "Technical breakdowns of personal and professional projects",
    color: "#059669"
  },
  {
    name: "Thoughts",
    slug: "thoughts",
    description: "Reflections on technology, career, and industry trends",
    color: "#DC2626"
  }
];

// Function to discover all markdown files in the blog directory
export const discoverBlogPosts = async (): Promise<BlogPost[]> => {
  const posts: BlogPost[] = [];

  try {
    // For each folder, try to discover markdown files
    for (const folder of blogFolders) {
      try {
        const folderPosts = await discoverPostsInFolder(folder.slug);
        posts.push(...folderPosts);
      } catch (error) {
        console.warn(`Could not scan folder ${folder.slug}:`, error);
      }
    }
  } catch (error) {
    console.error('Error discovering blog posts:', error);
  }

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

// Cache for the blog index
let blogIndexCache: { [key: string]: string[] } | null = null;

// Function to load the blog index manifest
const loadBlogIndex = async (): Promise<{ [key: string]: string[] }> => {
  if (blogIndexCache) {
    return blogIndexCache;
  }

  try {
    const response = await fetch('/blog/index.json');
    if (response.ok) {
      const index = await response.json();
      blogIndexCache = index;
      return index;
    }
  } catch (error) {
    console.warn('Could not load blog index:', error);
  }

  return {};
};

// Function to discover posts in a specific folder
const discoverPostsInFolder = async (folderSlug: string): Promise<BlogPost[]> => {
  const posts: BlogPost[] = [];

  try {
    const blogIndex = await loadBlogIndex();
    const filesToCheck = blogIndex[folderSlug] || [];

    for (const filename of filesToCheck) {
      try {
        const response = await fetch(`/blog/${folderSlug}/${filename}`);

        if (response.ok) {
          const markdownContent = await response.text();
          const post = parseMarkdownPost(markdownContent, folderSlug, filename);
          if (post) {
            posts.push(post);
          }
        }
      } catch (error) {
        console.warn(`Could not load ${folderSlug}/${filename}:`, error);
        continue;
      }
    }
  } catch (error) {
    console.error(`Error discovering posts in ${folderSlug}:`, error);
  }

  return posts;
};

// Function to parse a markdown file and extract metadata
const parseMarkdownPost = (content: string, folderSlug: string, filename: string): BlogPost | null => {
  try {
    const { data, content: markdownContent } = parseFrontmatter(content);

    // Generate slug from filename if not provided
    const slug = data.slug || filename.replace('.md', '');

    // Extract excerpt from content if not provided
    const excerpt = data.excerpt || extractExcerpt(markdownContent);

    const post = {
      title: data.title || 'Untitled Post',
      slug,
      date: data.date || new Date().toISOString().split('T')[0],
      folder: folderSlug,
      topics: data.topics || [],
      excerpt,
      markdownPath: `/blog/${folderSlug}/${filename}`,
      readTime: data.readTime || calculateReadTime(markdownContent)
    };

    return post;
  } catch (error) {
    console.error(`Error parsing markdown file ${filename}:`, error);
    return null;
  }
};

// Extract excerpt from markdown content
const extractExcerpt = (content: string): string => {
  // Remove markdown headers and get first paragraph
  const cleanContent = content
    .replace(/^#.*/gm, '') // Remove headers
    .replace(/\*\*(.*?)\*\*/g, '$1') // Remove bold
    .replace(/\*(.*?)\*/g, '$1') // Remove italic
    .replace(/`(.*?)`/g, '$1') // Remove inline code
    .replace(/\n+/g, ' ') // Replace newlines with spaces
    .trim();

  // Get first sentence or first 150 characters
  const firstSentence = cleanContent.split('.')[0];
  if (firstSentence.length > 20 && firstSentence.length < 200) {
    return firstSentence + '.';
  }

  return cleanContent.substring(0, 150) + '...';
};

// Calculate estimated read time
const calculateReadTime = (content: string): string => {
  const wordsPerMinute = 200;
  const words = content.split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return `${minutes} min read`;
};

// Load markdown content for a specific post
export const loadMarkdownContent = async (post: BlogPost): Promise<string> => {
  try {
    const response = await fetch(post.markdownPath);
    if (response.ok) {
      const content = await response.text();
      const { content: markdownContent } = parseFrontmatter(content);
      return markdownContent;
    }
  } catch (error) {
    console.error(`Error loading markdown content for ${post.slug}:`, error);
  }

  // Return empty content if file doesn't exist
  return `# ${post.title}\n\nContent could not be loaded.`;
};
