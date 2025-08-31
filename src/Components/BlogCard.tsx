import React from 'react';
import '../css/styles.css';

const BlogCard = ({ title, date, summary }) => (
  <article className="blogCard">
    <h2 className="blogTitle">{title}</h2>
    <time className="blogDate">{date}</time>
    <p className="blogSummary">{summary}</p>
    <button className="readMoreBtn">Read More</button>
  </article>
);

export default BlogCard;

