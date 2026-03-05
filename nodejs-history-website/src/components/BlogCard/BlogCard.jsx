import React from 'react';
import './BlogCard.css';

function BlogCard({ title, date, author, readTime, excerpt, category }) {
  return (
    <article className="blog-card">
      <div className="blog-card-header">
        <span className="blog-category">{category}</span>
        <span className="blog-date">{date}</span>
      </div>
      <h3 className="blog-title">{title}</h3>
      <p className="blog-excerpt">{excerpt}</p>
      <div className="blog-card-footer">
        <div className="blog-author">
          <span className="author-avatar">
            {author.split(' ').map(n => n[0]).join('')}
          </span>
          <span className="author-name">{author}</span>
        </div>
        <span className="read-time">{readTime} min read</span>
      </div>
    </article>
  );
}

export default BlogCard;