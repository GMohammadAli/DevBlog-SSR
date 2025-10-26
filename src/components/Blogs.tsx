"use client";
import { useAppSelector } from "@/lib/hooks";
import { Blog } from "@/lib/slices/blogsSlice";
import { RootState } from "@/lib/store";
import { escapeHtml, getReadTime } from "@/utils/utils";
import Link from "next/link";

const Blogs = () => {
  const blogs = useAppSelector((state: RootState) => state.blogs.blogs);
  return (
    <>
      <div id="postsList" className="posts-list" aria-live="polite">
        {blogs.map((blog: Blog) => (
          <article className="post-card" key={blog.id}>
            <div className="post-thumb" aria-hidden="true">
              {"DEV"}
            </div>
            <div className="post-body">
              <h3 className="post-title">
                <Link className="openPost" href={`/blogs/${blog.id}`}>
                  {escapeHtml(blog.title)}
                </Link>
              </h3>
              <div className="post-meta">
                <div className="author">
                  <div className="avatar" aria-hidden="true">
                    {(blog.author || "Admin")
                      .split(" ")
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join("")}
                  </div>
                  <div>
                    <div>{escapeHtml(blog.author)}</div>
                    <div className="muted">
                      {blog.date} • {getReadTime(blog.content)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
};

export default Blogs;
