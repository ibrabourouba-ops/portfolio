import { Quote } from "lucide-react";
import { Card } from "../ui/Card";

export function TestimonialCard({ testimonial }) {
  return (
    <Card className="flex h-full flex-col gap-4 p-6">
      <Quote className="text-primary/40" size={28} />
      <p className="flex-1 text-sm leading-relaxed text-ink/70 dark:text-paper/70">
        {testimonial.quote}
      </p>
      <div className="flex items-center gap-3">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          loading="lazy"
          className="h-11 w-11 rounded-full object-cover"
        />
        <div>
          <p className="text-sm font-semibold text-ink dark:text-paper">{testimonial.name}</p>
          <p className="text-xs text-ink/50 dark:text-paper/50">{testimonial.role}</p>
        </div>
      </div>
    </Card>
  );
}
