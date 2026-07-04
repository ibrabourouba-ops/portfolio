import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { DialogContent, DialogTitle, DialogDescription } from "../ui/Dialog";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";

export function ProjectModal({ project }) {
  return (
    <DialogContent>
      <img
        src={project.image}
        alt={`${project.title} preview`}
        className="mb-4 aspect-[16/9] w-full rounded-xl object-cover"
      />
      <DialogTitle className="font-display text-2xl font-semibold text-ink dark:text-paper">
        {project.title}
      </DialogTitle>
      <DialogDescription className="mt-2 text-sm text-ink/60 dark:text-paper/60">
        {project.description}
      </DialogDescription>

      <div className="mt-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink/40 dark:text-paper/40">
          Key features
        </p>
        <ul className="mt-2 space-y-1.5">
          {project.features.map((f) => (
            <li key={f} className="flex gap-2 text-sm text-ink/70 dark:text-paper/70">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
              {f}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <Badge key={t}>{t}</Badge>
        ))}
      </div>

      <div className="mt-6 flex gap-3">
        <Button as="a" href={project.demo} target="_blank" rel="noopener noreferrer" size="sm">
          <ExternalLink size={15} /> Live demo
        </Button>
        <Button as="a" href={project.github} target="_blank" rel="noopener noreferrer" variant="outline" size="sm">
          <FaGithub size={15} /> Source
        </Button>
      </div>
    </DialogContent>
  );
}
