import { useQuery } from "@tanstack/react-query";
import { Reveal, StaggerGroup, staggerItem } from "../animations/Reveal";
import { BlogCard } from "../cards/BlogCard";
import { BlogCardSkeleton } from "../ui/Skeleton";
import { fetchBlogPosts } from "../../services/blogService";
import { motion } from "framer-motion";

export function Blog() {
  const { data: posts, isLoading, isError } = useQuery({
    queryKey: ["blog-posts"],
    queryFn: fetchBlogPosts,
  });

  return (
    <section id="blog" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <p className="font-mono text-sm text-primary">Blog</p>
        <h2 className="mt-2 font-display text-3xl font-bold text-ink dark:text-paper sm:text-4xl">
          Latest writing
        </h2>
      </Reveal>

      {isLoading && (
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <BlogCardSkeleton key={i} />
          ))}
        </div>
      )}

      {isError && (
        <p className="mt-12 text-sm text-red-500">Couldn't load posts right now — please try again shortly.</p>
      )}

      {posts && (
        <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <motion.div key={post.id} variants={staggerItem}>
              <BlogCard post={post} />
            </motion.div>
          ))}
        </StaggerGroup>
      )}
    </section>
  );
}
