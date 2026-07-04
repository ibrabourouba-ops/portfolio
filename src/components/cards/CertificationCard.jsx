import { Award } from "lucide-react";
import { Card } from "../ui/Card";

export function CertificationCard({ certification }) {
  return (
    <Card className="flex items-start gap-4 p-5 transition-transform duration-300 hover:-translate-y-1">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15 text-primary">
        <Award size={20} />
      </div>
      <div>
        <p className="font-display text-sm font-semibold text-ink dark:text-paper">{certification.name}</p>
        <p className="mt-1 text-xs text-ink/50 dark:text-paper/50">
          {certification.issuer} · {certification.year}
        </p>
      </div>
    </Card>
  );
}
