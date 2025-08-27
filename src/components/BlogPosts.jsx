import React from 'react';
import { Clock } from 'lucide-react';

const BlogPosts = ({ posts, onPostClick }) => {
  return (
    <section id="blog" className="py-16 px-6 bg-gradient-to-b from-space-dark/20 to-transparent">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-cosmic-purple-100 font-space">
          Blog Posts
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <article
              key={index}
              className="group relative bg-gradient-to-br from-cosmic-purple-900/40 to-space-dark/60 
                         backdrop-blur-sm border border-cosmic-purple-500/20 rounded-xl p-6
                         hover:border-cosmic-purple-400/40 transition-all duration-300
                         hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-cosmic-purple-500/20"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cosmic-purple-500/5 to-transparent 
                              rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium
                                   bg-cosmic-purple-500/20 text-cosmic-purple-200 border border-cosmic-purple-500/30">
                    {post.category}
                  </span>
                  <time className="text-cosmic-purple-300 text-sm font-medium">
                    {post.date}
                  </time>
                </div>
                
                <h3 className="text-xl font-bold text-cosmic-purple-100 mb-3 group-hover:text-white transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-cosmic-purple-200 text-sm leading-relaxed mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-cosmic-purple-300 text-xs">
                    <Clock size={12} className="mr-1" />
                    {post.readTime}
                  </div>
                  
                  <button
                    onClick={() => onPostClick(post)}
                    className="inline-flex items-center text-sm font-medium text-cosmic-purple-200 
                               hover:text-white transition-colors group"
                  >
                    Đọc tiếp
                    <svg 
                      className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPosts;