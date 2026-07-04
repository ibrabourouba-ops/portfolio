import { useState } from "react";
import { motion } from "framer-motion";
import { Reveal, StaggerGroup, staggerItem } from "../animations/Reveal";
import { Card } from "../ui/Card";
import { ProgressBar } from "../ui/ProgressBar";
import { SKILL_CATEGORIES } from "../../data/skills";
import { cn } from "../../lib/utils";

export function Skills() {
  const [activeCategory, setActiveCategory] = useState(SKILL_CATEGORIES[0].id);
  const current = SKILL_CATEGORIES.find((c) => c.id === activeCategory);

  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <p className="font-mono text-sm text-primary">Skills</p>
        <h2 className="mt-2 font-display text-3xl font-bold text-ink dark:text-paper sm:text-4xl">
          Tools I reach for
        </h2>
      </Reveal>

      <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-2">
        {SKILL_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              activeCategory === cat.id
                ? "border-transparent bg-gradient-to-r from-primary to-secondary text-white"
                : "border-ink/10 text-ink/60 hover:text-ink dark:border-white/10 dark:text-paper/60 dark:hover:text-paper"
            )}
          >
            {cat.label}
          </button>
        ))}
      </Reveal>

      <StaggerGroup
        key={activeCategory}
        className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {current.skills.map((skill) => (
          <motion.div key={skill.name} variants={staggerItem}>
            <Card className="p-5 transition-transform duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <p className="font-medium text-ink dark:text-paper">{skill.name}</p>
                <span className="font-mono text-xs text-ink/40 dark:text-paper/40">{skill.level}%</span>
              </div>
              <ProgressBar value={skill.level} className="mt-3" />
            </Card>
          </motion.div>
        ))}
      </StaggerGroup>
    </section>
  );
}
