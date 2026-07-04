import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";
import { Dialog, DialogTrigger } from "../ui/Dialog";
import { ProjectModal } from "./ProjectModal";

export function ProjectCard({ project }) {
  return (
    <Dialog>
      <Card className="group flex h-full flex-col overflow-hidden !p-0">
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <div className="absolute right-3 top-3 flex gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source on GitHub`}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink hover:bg-white"
            >
              <FaGithub size={16} />
            </a>
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View live demo of ${project.title}`}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink hover:bg-white"
            >
              <ExternalLink size={16} />
            </a>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-3 p-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-ink dark:text-paper">{project.title}</h3>
          </div>
          <p className="text-sm text-ink/60 dark:text-paper/60 line-clamp-2">{project.description}</p>
          <div className="flex flex-wrap gap-1.5">
            {project.tech.slice(0, 3).map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
            {project.tech.length > 3 && <Badge>+{project.tech.length - 3}</Badge>}
          </div>
          <DialogTrigger asChild>
            <motion.button
              whileTap={{ scale: 0.97 }}
              className="mt-auto self-start text-sm font-semibold text-primary hover:underline"
            >
              View details →
            </motion.button>
          </DialogTrigger>
        </div>
      </Card>
      <ProjectModal project={project} />
    </Dialog>
  );
}
