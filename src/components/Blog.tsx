import { Blog } from "@/lib/slices/blogsSlice";
import { getReadTime } from "@/utils/utils";
import Link from "next/link";

interface BlogCardProps {
  blog: Blog;
}

const BlogCard = ({ blog }: BlogCardProps) => {
  return (
    <div className="overlay">
      <article
        className="article-modal"
        role="article"
        aria-labelledby="articleTitle"
      >
        <Link className="close" href="/">
          Go Back
        </Link>
        <header className="article-header">
          <h1>{blog.title}</h1>
          <div className="article-meta">
            <div className="author">
              <div className="avatar">
                {(blog.author || "Admin")
                  .split(" ")
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join("")}
              </div>
              <div>
                <div>{blog.author}</div>
                <div className="muted">{`${blog.date} • ${getReadTime(
                  blog.content
                )}`}</div>
              </div>
            </div>
          </div>
        </header>

        <div
          id="articleContent"
          className="article-content"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        ></div>
      </article>
    </div>
  );
};

export default BlogCard;
