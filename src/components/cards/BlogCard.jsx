import { Card } from "../ui/Card";

export function BlogCard({ post }) {
  const date = new Date(post.date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <a href={post.url} className="block h-full">
      <Card className="group flex h-full flex-col overflow-hidden !p-0 transition-transform duration-300 hover:-translate-y-1.5">
        <div className="aspect-[16/9] overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        <div className="flex flex-1 flex-col gap-2 p-5">
          <p className="font-mono text-xs text-ink/40 dark:text-paper/40">{date} · {post.readTime}</p>
          <h3 className="font-display text-base font-semibold text-ink dark:text-paper">{post.title}</h3>
          <p className="text-sm text-ink/60 dark:text-paper/60 line-clamp-2">{post.excerpt}</p>
          <span className="mt-auto text-sm font-semibold text-primary">Read article →</span>
        </div>
      </Card>
    </a>
  );
}
