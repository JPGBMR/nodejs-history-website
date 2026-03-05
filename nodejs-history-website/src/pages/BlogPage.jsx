import React from 'react';
import BlogCard from '../components/BlogCard/BlogCard';
import { blogPostsData } from '../data/blogPosts';
import './BlogPage.css';

function BlogPage() {
  return (
    <div className="page blog-page">
      <div className="container">
        <div className="page-header">
          <h1>Blog Articles</h1>
          <p>
            Stay informed with in-depth articles about Node.js history, 
            technical deep-dives, and the latest developments in the ecosystem.
          </p>
        </div>
        <div className="blog-grid">
          {blogPostsData.map((post) => (
            <BlogCard
              key={post.id}
              title={post.title}
              date={post.date}
              author={post.author}
              readTime={post.readTime}
              excerpt={post.excerpt}
              category={post.category}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default BlogPage;