import { useState } from 'react';
import { FaArrowLeft, FaCalendarAlt, FaFolderOpen, FaTags } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import ThemeToggle from '../../components/layout/ThemeToggle';
import { useBlogData } from '../../hooks/useBlogData';
import './BlogPage.css';

type ViewMode = 'date' | 'topic' | 'directory';

const BlogPage = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('date');
  const { posts, folders, getPostsByTopic, loading, error } = useBlogData();

  // Generate consistent subtle colors for topic tags
  const getTopicColor = (topic: string) => {
    const colors = [
      { bg: '#EFF6FF', text: '#1D4ED8' }, // blue
      { bg: '#ECFDF5', text: '#047857' }, // emerald
      { bg: '#FFFBEB', text: '#B45309' }, // amber
      { bg: '#FEF2F2', text: '#DC2626' }, // red
      { bg: '#F3E8FF', text: '#7C3AED' }, // violet
      { bg: '#ECFEFF', text: '#0891B2' }, // cyan
      { bg: '#F7FEE7', text: '#65A30D' }, // lime
      { bg: '#FFF7ED', text: '#EA580C' }, // orange
      { bg: '#FDF2F8', text: '#DB2777' }, // pink
      { bg: '#EEF2FF', text: '#4F46E5' }, // indigo
    ];

    // Use topic string to generate consistent hash for color selection
    let hash = 0;
    for (let i = 0; i < topic.length; i++) {
      hash = ((hash << 5) - hash + topic.charCodeAt(i)) & 0xffffffff;
    }
    return colors[Math.abs(hash) % colors.length];
  };

  if (loading) {
    return (
      <div className="blog-page">
        <div className="container">
          <div className="loading">Loading blog posts...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="blog-page">
        <div className="container">
          <div className="error">Error loading blog posts: {error}</div>
        </div>
      </div>
    );
  }

  const renderDateView = () => {
    const sortedPosts = [...posts].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    return (
      <div className="posts-list">
        {sortedPosts.map((post) => (
          <div key={post.slug} className="post-item">
            <Link to={`/blog/${post.folder}/${post.slug}`}>
              <div className="post-header">
                <h3>{post.title}</h3>
                <div className="post-meta">
                  <span className="post-date">
                    <FaCalendarAlt /> {new Date(post.date).toLocaleDateString()}
                  </span>
                  <span className="post-folder">
                    {folders.find(f => f.slug === post.folder)?.name}
                  </span>
                </div>
              </div>
                  <p className="post-excerpt">{post.excerpt}</p>
                  <div className="post-footer">
                    <div className="post-topics">
                      {post.topics.map((topic) => (
                        <span
                          key={topic}
                          className="topic-tag"
                          style={{
                            backgroundColor: getTopicColor(topic).bg,
                            color: getTopicColor(topic).text
                          }}
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                    {post.readTime && <span className="read-time">{post.readTime}</span>}
                  </div>
            </Link>
          </div>
        ))}
      </div>
    );
  };

  const renderTopicView = () => {
    const topicGroups = getPostsByTopic();

    return (
      <div className="topic-view">
        {Object.entries(topicGroups).map(([topic, posts]) => (
          <div key={topic} className="topic-group">
            <h3 className="topic-title">
              <FaTags />
              <span
                className="topic-tag topic-header-tag"
                style={{
                  backgroundColor: getTopicColor(topic).bg,
                  color: getTopicColor(topic).text
                }}
              >
                {topic}
              </span>
              ({posts.length})
            </h3>
            <div className="topic-posts">
              {posts.map((post) => (
                <div key={post.slug} className="topic-post-item">
                  <Link to={`/blog/${post.folder}/${post.slug}`}>
                    <h4>{post.title}</h4>
                    <p className="topic-post-excerpt">{post.excerpt}</p>
                    <div className="post-meta">
                      <span className="post-date">{new Date(post.date).toLocaleDateString()}</span>
                      <span className="post-folder">
                        {folders.find(f => f.slug === post.folder)?.name}
                      </span>
                      {post.readTime && <span className="read-time">{post.readTime}</span>}
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderDirectoryView = () => {
    return (
      <div className="directory-view">
        {folders.map((folder) => {
          const folderPosts = posts.filter(post => post.folder === folder.slug);
          return (
            <div key={folder.slug} className="directory-folder">
              <div className="folder-header">
                <h3>
                  <FaFolderOpen style={{ color: folder.color }} /> {folder.name}
                </h3>
                <p>{folder.description}</p>
              </div>
              <div className="folder-posts">
                {folderPosts.map((post) => (
                  <div key={post.slug} className="directory-post-item">
                    <Link to={`/blog/${post.folder}/${post.slug}`}>
                      <h4>{post.title}</h4>
                      <p>{post.excerpt}</p>
                      <div className="post-topics">
                        {post.topics.map((topic) => (
                          <span
                            key={topic}
                            className="topic-tag"
                            style={{
                              backgroundColor: getTopicColor(topic).bg,
                              color: getTopicColor(topic).text
                            }}
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                      <div className="post-meta">
                        <span className="post-date">
                          <FaCalendarAlt /> {new Date(post.date).toLocaleDateString()}
                        </span>
                        {post.readTime && <span className="read-time">{post.readTime}</span>}
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderContent = () => {
    switch (viewMode) {
      case 'date':
        return renderDateView();
      case 'topic':
        return renderTopicView();
      case 'directory':
        return renderDirectoryView();
      default:
        return renderDateView();
    }
  };

  return (
    <div className="blog-page">
      <div className="container">
        <div className="blog-page-header">
          <Link to="/" className="back-link">
            <FaArrowLeft /> Back to Portfolio
          </Link>
          <h1>Blog</h1>
          <p>Thoughts, projects, and technical deep-dives</p>
        </div>

        <div className="view-controls">
          <button
            className={`view-button ${viewMode === 'date' ? 'active' : ''}`}
            onClick={() => setViewMode('date')}
          >
            <FaCalendarAlt /> Date
          </button>
          <button
            className={`view-button ${viewMode === 'topic' ? 'active' : ''}`}
            onClick={() => setViewMode('topic')}
          >
            <FaTags /> Topic
          </button>
          <button
            className={`view-button ${viewMode === 'directory' ? 'active' : ''}`}
            onClick={() => setViewMode('directory')}
          >
            <FaFolderOpen /> Directory
          </button>
        </div>

        <div className="blog-content">
          {renderContent()}
        </div>
      </div>
      <ThemeToggle />
    </div>
  );
};

export default BlogPage;
