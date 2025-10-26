const FeaturedFeed = () => {
  return (
    <section className="hero" id="hero">
      <div className="hero-left">
        <h1>DevBlog — notes and stories for developers</h1>
        <p className="muted">
          Long-form articles, tutorials and thought pieces about building
          software and the craft around it.
        </p>
        <div className="hero-meta">
          <a href="#" className="chip">
            #webdev
          </a>
          <a href="#" className="chip">
            #react
          </a>
          <a href="#" className="chip">
            #css
          </a>
        </div>
      </div>
      <div className="hero-right">
        <svg width="400" height="240" xmlns="http://www.w3.org/2000/svg">
          <rect width="100%" height="100%" fill="#0f172a" />
          <text
            x="50%"
            y="50%"
            fill="#ffffff"
            fontSize="18"
            fontFamily="Inter, sans-serif"
            textAnchor="middle"
            dominantBaseline="middle"
          >
            Featured
          </text>
        </svg>
      </div>
    </section>
  );
};

export default FeaturedFeed;
