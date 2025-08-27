import { useState, useEffect } from 'react';

// Import tất cả JSON files
import projectsData from '../data/content/projects.json';
import personalData from '../data/content/personal.json';
import skillsData from '../data/content/skills.json';
import blogPostsData from '../data/content/blog-posts.json';
import categoriesData from '../data/content/categories.json';
import uiContentData from '../data/content/ui-content.json';

/**
 * Custom hook để quản lý và load content từ JSON files
 * Cung cấp centralized data management cho toàn bộ trang web
 */
export const useContent = () => {
  const [content, setContent] = useState({
    projects: [],
    personal: {},
    skills: {},
    blogPosts: [],
    categories: [],
    ui: {},
    loading: true,
    error: null
  });

  useEffect(() => {
    try {
      // Load tất cả dữ liệu từ JSON files
      setContent({
        projects: projectsData,
        personal: personalData,
        skills: skillsData,
        blogPosts: blogPostsData,
        categories: categoriesData,
        ui: uiContentData,
        loading: false,
        error: null
      });
    } catch (error) {
      setContent(prev => ({
        ...prev,
        loading: false,
        error: error.message
      }));
    }
  }, []);

  // Helper methods để lấy dữ liệu cụ thể
  const getProjectsByCategory = (category) => {
    if (category === 'All') return content.projects;
    return content.projects.filter(project => project.category === category);
  };

  const getFeaturedProjects = () => {
    return content.projects.filter(project => project.featured);
  };

  const getBlogPostBySlug = (slug) => {
    return content.blogPosts.find(post => post.slug === slug);
  };

  const getBlogPostsByCategory = (category) => {
    if (category === 'All') return content.blogPosts;
    return content.blogPosts.filter(post => post.category === category);
  };

  const getSkillsByCategory = (category) => {
    return content.skills[category] || [];
  };

  const getUIText = (section, key) => {
    return content.ui[section]?.[key] || '';
  };

  return {
    ...content,
    // Helper methods
    getProjectsByCategory,
    getFeaturedProjects,
    getBlogPostBySlug,
    getBlogPostsByCategory,
    getSkillsByCategory,
    getUIText
  };
};

// Hook riêng biệt cho từng loại content nếu cần tối ưu performance
export const useProjects = () => {
  const { projects, categories, getProjectsByCategory, getFeaturedProjects } = useContent();
  return { projects, categories, getProjectsByCategory, getFeaturedProjects };
};

export const usePersonalInfo = () => {
  const { personal } = useContent();
  return personal;
};

export const useSkills = () => {
  const { skills, getSkillsByCategory } = useContent();
  return { skills, getSkillsByCategory };
};

export const useBlogPosts = () => {
  const { blogPosts, getBlogPostBySlug, getBlogPostsByCategory } = useContent();
  return { blogPosts, getBlogPostBySlug, getBlogPostsByCategory };
};

export const useUIContent = () => {
  const { ui, getUIText } = useContent();
  return { ui, getUIText };
};

export default useContent;