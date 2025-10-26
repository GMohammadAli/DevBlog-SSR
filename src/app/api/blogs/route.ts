import { Blog } from "@/lib/slices/blogsSlice";
import { NextResponse } from "next/server";
const blogs: Blog[] = [
  {
    id: "p1",
    title: "Build accessible UI components in 2025",
    author: "Priya Sharma",
    date: "2025-10-18",
    content: `<p>Accessibility should be integrated into every stage of product development. This article covers practical patterns — from semantic HTML to automation testing and user research with assistive technologies.</p>
              <h3>Start with semantics</h3>
              <p>Use semantic tags, proper ARIA roles only when necessary, and ensure focus order is logical.</p>
              <p>... (demo content) ...</p>`,
  },
  {
    id: "p2",
    title: "JavaScript performance patterns you actually need",
    author: "Ahmed Khan",
    date: "2025-09-26",
    content: `<p>Performance is a story of tradeoffs. This post highlights quick wins and measure-driven strategies.</p>
              <h3>Measure first</h3>
              <p>Use RUM and synthetic labs to discover real bottlenecks...</p>`,
  },
  {
    id: "p3",
    title: "Design systems checklist for teams",
    author: "Sunita Rao",
    date: "2025-08-14",
    content: `<p>Design systems age. Plan for evolution and governance early. This checklist helps you avoid common traps.</p>`,
  },
];

export async function GET() {
  return NextResponse.json(blogs);
}

export async function POST(req: Request) {
  const newBlog = await req.json();
  blogs.push({ id: Date.now(), ...newBlog });
  return NextResponse.json({ message: "Added", blog: newBlog });
}
