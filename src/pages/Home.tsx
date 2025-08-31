import React, { useState } from "react";

const sampleBlogs = [
  {
    title: "Understanding Trailing Returns",
    date: "Aug 15, 2025",
    excerpt: "Learn how trailing returns provide a snapshot of portfolio performance over varying time horizons and why they are crucial for evaluating investment strategies.",
    category: "Investment Analysis",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1171&q=80"
  },
  {
    title: "NAV and Portfolio Construction",
    date: "Jul 02, 2025",
    excerpt: "Explore the importance of Net Asset Value (NAV) accuracy and how it influences portfolio construction decisions and risk management.",
    category: "Portfolio Management",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
  },
  {
    title: "Simple Drawdown Analysis",
    date: "May 10, 2025",
    excerpt: "Discover how drawdown metrics help investors assess downside risk, manage losses, and maintain disciplined investment approaches.",
    category: "Risk Management",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
  },
  {
    title: "Risk-Adjusted Performance Metrics",
    date: "Mar 05, 2025",
    excerpt: "An overview of key risk-adjusted measures like Sharpe ratio and Sortino ratio that refine performance evaluation beyond raw returns.",
    category: "Performance Metrics",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1115&q=80"
  },
  {
    title: "Diversification Benefits in Portfolio Management",
    date: "Jan 20, 2025",
    excerpt: "Understand how effective diversification reduces risk and improves the probability of achieving stable portfolio growth.",
    category: "Portfolio Strategy",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
  },
];

const categories = ["All", "Investment Analysis", "Portfolio Management", "Risk Management", "Performance Metrics", "Portfolio Strategy"];

const Home: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBlogs = sampleBlogs.filter(blog => {
    const matchesCategory = selectedCategory === "All" || blog.category === selectedCategory;
    const matchesSearch = blog.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="blog-container">
      {/* Hero Section */}
      <section className="blog-hero">
        <div className="hero-content">
          <h1>Financial Insights & Analysis</h1>
          <p>Expert articles on investment strategies, portfolio management, and market analysis</p>
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="search-btn">
              <i className="search-icon">🔍</i>
            </button>
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="category-filters">
        <div className="categories">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Blog Grid */}
      <section className="blog-content">
        <h2 className="section-title">Latest Articles</h2>
        <div className="blog-grid">
          {filteredBlogs.map((blog, index) => (
            <article key={index} className="blog-card">
              <div className="card-image">
                <img src={blog.image} alt={blog.title} />
                <div className="card-category">{blog.category}</div>
              </div>
              <div className="card-content">
                <div className="card-meta">
                  <span className="card-date">{blog.date}</span>
                  <span className="card-read-time">{blog.readTime}</span>
                </div>
                <h3 className="card-title">{blog.title}</h3>
                <p className="card-excerpt">{blog.excerpt}</p>
                <button className="card-read-more">
                  Read More
                  <span className="arrow">→</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="newsletter-content">
          <h2>Stay Updated with Our Insights</h2>
          <p>Subscribe to our newsletter for the latest articles on investment strategies and market trends</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email" />
            <button className="subscribe-btn">Subscribe</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;