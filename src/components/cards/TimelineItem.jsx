import { Reveal } from "../animations/Reveal";
import { Badge } from "../ui/Badge";

export function TimelineItem({ index, title, subtitle, start, end, points = [], tech, isLast }) {
  return (
    <Reveal direction="up" delay={index * 0.08} className="relative pl-10">
      {!isLast && (
        <span className="absolute left-[7px] top-7 h-[calc(100%+1.5rem)] w-px bg-ink/10 dark:bg-white/10" />
      )}
      <span className="absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary ring-4 ring-paper dark:ring-ink" />

      <div className="pb-10">
        <p className="font-mono text-xs text-ink/40 dark:text-paper/40">{start} — {end}</p>
        <h3 className="mt-1 font-display text-lg font-semibold text-ink dark:text-paper">{title}</h3>
        <p className="text-sm font-medium text-primary">{subtitle}</p>

        {points.length > 0 && (
          <ul className="mt-3 space-y-1.5">
            {points.map((point) => (
              <li key={point} className="flex gap-2 text-sm text-ink/65 dark:text-paper/65">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-ink/30 dark:bg-paper/30" />
                {point}
              </li>
            ))}
          </ul>
        )}

        {tech && tech.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {tech.map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </div>
        )}
      </div>
    </Reveal>
  );
}
