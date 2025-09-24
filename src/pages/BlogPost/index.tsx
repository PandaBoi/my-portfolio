import { useEffect, useState } from 'react';
import { FaArrowLeft, FaCalendarAlt, FaClock, FaTags } from 'react-icons/fa';
import ReactMarkdown from 'react-markdown';
import { Link, Navigate, useParams } from 'react-router-dom';
import remarkGfm from 'remark-gfm';
import ThemeToggle from '../../components/layout/ThemeToggle';
import { useBlogData } from '../../hooks/useBlogData';
import type { BlogPost } from '../../portfolio';
import './BlogPostPage.css';

const BlogPostPage = () => {
  const { folder, slug } = useParams<{ folder: string; slug: string }>();
  const { posts, folders, loadMarkdownContent } = useBlogData();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [markdownContent, setMarkdownContent] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (posts.length === 0) return; // Wait for posts to load

    // Find the post
    const foundPost = posts.find(
      p => p.folder === folder && p.slug === slug
    );

    if (!foundPost) {
      setError('Post not found');
      setLoading(false);
      return;
    }

    setPost(foundPost);

    // Load markdown content
    const loadMarkdown = async () => {
      try {
        const content = await loadMarkdownContent(foundPost);
        setMarkdownContent(content);
      } catch (err) {
        setError('Failed to load post content');
      } finally {
        setLoading(false);
      }
    };

    loadMarkdown();
  }, [folder, slug, posts, loadMarkdownContent]);

  if (loading) {
    return (
      <div className="blog-post-page">
        <div className="container">
          <div className="loading">Loading...</div>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return <Navigate to="/blog" replace />;
  }

  const folderData = folders.find(f => f.slug === post.folder);

  return (
    <div className="blog-post-page">
      <div className="container">
        <div className="post-header">
          <Link to="/blog" className="back-link">
            <FaArrowLeft /> Back to Blog
          </Link>

          <div className="post-meta">
            <span className="post-folder" style={{ backgroundColor: folderData?.color }}>
              {folderData?.name}
            </span>
            <span className="post-date">
              <FaCalendarAlt /> {new Date(post.date).toLocaleDateString()}
            </span>
            {post.readTime && (
              <span className="read-time">
                <FaClock /> {post.readTime}
              </span>
            )}
          </div>

          <h1 className="post-title">{post.title}</h1>

          <div className="post-topics">
            <FaTags />
            {post.topics.map((topic) => (
              <span key={topic} className="topic-tag">{topic}</span>
            ))}
          </div>
        </div>

        <article className="post-content">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h1: ({ children }) => <h1 className="markdown-h1">{children}</h1>,
              h2: ({ children }) => <h2 className="markdown-h2">{children}</h2>,
              h3: ({ children }) => <h3 className="markdown-h3">{children}</h3>,
              p: ({ children }) => <p className="markdown-p">{children}</p>,
              code: ({ inline, children, ...props }: any) => (
                inline ?
                  <code className="markdown-inline-code" {...props}>{children}</code> :
                  <code className="markdown-code-block" {...props}>{children}</code>
              ),
              pre: ({ children }) => <pre className="markdown-pre">{children}</pre>,
              blockquote: ({ children }) => <blockquote className="markdown-blockquote">{children}</blockquote>,
              a: ({ href, children }) => (
                <a href={href} className="markdown-link" target="_blank" rel="noopener noreferrer">
                  {children}
                </a>
              ),
              img: ({ src, alt }) => (
                <img src={src} alt={alt} className="markdown-image" />
              ),
            }}
          >
            {markdownContent}
          </ReactMarkdown>
        </article>
      </div>
      <ThemeToggle />
    </div>
  );
};

export default BlogPostPage;
