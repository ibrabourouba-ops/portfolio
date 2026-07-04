import { Code2, Smartphone, Palette, Server, Sparkles } from "lucide-react";
import { Card } from "../ui/Card";

const ICONS = { Code2, Smartphone, Palette, Server, Sparkles };

export function ServiceCard({ service }) {
  const Icon = ICONS[service.icon] ?? Code2;

  return (
    <Card className="group p-6 transition-transform duration-300 hover:-translate-y-1.5">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white shadow-md shadow-primary/20 transition-transform duration-300 group-hover:scale-110">
        <Icon size={22} />
      </div>
      <h3 className="mt-5 font-display text-lg font-semibold text-ink dark:text-paper">{service.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink/60 dark:text-paper/60">{service.description}</p>
    </Card>
  );
}
