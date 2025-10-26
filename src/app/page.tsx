import Blogs from "@/components/Blogs";
import FeaturedFeed from "@/components/FeaturedFeed";

export default function Home() {
  return (
    <div>
      <section className="feed">
        <FeaturedFeed />
        <Blogs />
      </section>
    </div>
  );
}
