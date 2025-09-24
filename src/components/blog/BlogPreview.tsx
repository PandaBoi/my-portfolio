import { motion } from 'framer-motion';
import { FaArrowRight, FaCalendarAlt, FaFolder } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useBlogData } from '../../hooks/useBlogData';
import './BlogPreview.css';

const MotionDiv = motion.div;

const BlogPreview = () => {
  const { folders, getRecentPosts, loading, error } = useBlogData();
  const recentPosts = getRecentPosts(3);

  if (loading) {
    return (
      <section className="blog-preview" id="blog">
        <div className="container">
          <div className="loading">Loading blog posts...</div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="blog-preview" id="blog">
        <div className="container">
          <div className="error">Error loading blog posts: {error}</div>
        </div>
      </section>
    );
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section className="blog-preview" id="blog">
      <MotionDiv
        className="container"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        <motion.div className="blog-header" variants={item}>
          <h2 className="section-title">Latest Blog Posts</h2>
          <Link to="/blog" className="view-all-link">
            View All Posts <FaArrowRight />
          </Link>
        </motion.div>

        <div className="blog-folders">
          {folders.map((folder, index) => (
            <MotionDiv
              key={folder.slug}
              className="folder-card"
              variants={item}
              whileHover={{ y: -5 }}
            >
              <div
                className="folder-icon"
                style={{ backgroundColor: folder.color }}
              >
                <FaFolder />
              </div>
              <h3>{folder.name}</h3>
              <p>{folder.description}</p>
              <div className="post-count">
                {recentPosts.filter(post => post.folder === folder.slug).length} posts
              </div>
            </MotionDiv>
          ))}
        </div>

        <div className="recent-posts">
          <h3>Recent Posts</h3>
          <div className="posts-grid">
            {recentPosts.map((post, index) => (
              <MotionDiv
                key={post.slug}
                className="post-card"
                variants={item}
                whileHover={{ y: -3 }}
              >
                <Link to={`/blog/${post.folder}/${post.slug}`}>
                  <div className="post-meta">
                  <span className="post-folder">
                    {folders.find(f => f.slug === post.folder)?.name}
                  </span>
                    <div className="post-date">
                      <FaCalendarAlt />
                      {new Date(post.date).toLocaleDateString()}
                    </div>
                  </div>
                  <h4>{post.title}</h4>
                  <p>{post.excerpt}</p>
                  {post.readTime && (
                    <div className="read-time">{post.readTime}</div>
                  )}
                </Link>
              </MotionDiv>
            ))}
          </div>
        </div>
      </MotionDiv>
    </section>
  );
};

export default BlogPreview;
