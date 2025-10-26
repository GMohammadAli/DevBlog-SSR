"use client";

import BlogCard from "@/components/Blog";
import { useAppSelector } from "@/lib/hooks";
import { RootState } from "@/lib/store";
import { useParams } from "next/navigation";

export default function Blog() {
  const params = useParams();
  const blogId = params.id;
  const blog = useAppSelector((state: RootState) =>
    state.blogs.blogs.find((blog) => blog.id === blogId)
  );

  if (!blog) return <p>No Blog Found</p>;
  return <BlogCard blog={blog} />;
}
