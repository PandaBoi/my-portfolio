import { useEffect, useState } from 'react';
import type { BlogFolder, BlogPost } from '../data/types';
import { discoverBlogPosts, loadMarkdownContent } from '../utils/blogDiscovery';
import { blogFolders } from '../data/blog';

export const useBlogData = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [folders] = useState<BlogFolder[]>(blogFolders);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const loadPosts = async () => {
      try {
        setLoading(true);
        setError('');
        const discoveredPosts = await discoverBlogPosts();
        setPosts(discoveredPosts);
      } catch (err) {
        setError('Failed to load blog posts');
        console.error('Error loading blog posts:', err);
        setPosts([]);
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, []);

  const getPostsByFolder = (folderSlug: string) => {
    return posts.filter(post => post.folder === folderSlug);
  };

  const getPostsByTopic = () => {
    const topicGroups: { [key: string]: BlogPost[] } = {};

    posts.forEach((post) => {
      post.topics.forEach((topic) => {
        if (!topicGroups[topic]) {
          topicGroups[topic] = [];
        }
        topicGroups[topic].push(post);
      });
    });

    return topicGroups;
  };

  const getRecentPosts = (limit: number = 3) => {
    return posts.slice(0, limit);
  };

  return {
    posts,
    folders,
    loading,
    error,
    getPostsByFolder,
    getPostsByTopic,
    getRecentPosts,
    loadMarkdownContent
  };
};
