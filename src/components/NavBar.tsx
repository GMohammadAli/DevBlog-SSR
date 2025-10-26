import Link from "next/link";

const NavBar = () => {
  return (
    <div>
      <header className="topnav">
        <div className="container topnav-inner">
          <div className="brand" aria-label="DevBlog home">
            <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
              <rect width="24" height="24" rx="5" fill="#0ea5a3" />
              <text
                x="50%"
                y="75%"
                textAnchor="middle"
                fontFamily="Inter, sans-serif"
                fontWeight="700"
                fontSize="12"
                fill="white"
              >
                DB
              </text>
            </svg>
            <a href="#" className="brand-title">
              DevBlog
            </a>
          </div>
          {/* TODO */}
          {/* implement search functionality */}
          <div className="topnav-actions">
            <div className="search">
              <input
                id="search"
                type="search"
                placeholder="Search posts, tags..."
                aria-label="Search posts"
              />
            </div>

            <Link href="/blogs/create" className="btn btn-primary write-btn">
              Write
            </Link>
          </div>
        </div>
      </header>
    </div>
  );
};

export default NavBar;
