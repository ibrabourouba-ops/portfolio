import { Reveal } from "../animations/Reveal";
import { TimelineItem } from "../cards/TimelineItem";
import { EXPERIENCE } from "../../data/experience";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-4xl px-6 py-28">
      <Reveal>
        <p className="font-mono text-sm text-primary">Experience</p>
        <h2 className="mt-2 font-display text-3xl font-bold text-ink dark:text-paper sm:text-4xl">
          Where I've worked
        </h2>
      </Reveal>

      <div className="mt-12">
        {EXPERIENCE.map((exp, i) => (
          <TimelineItem
            key={exp.id}
            index={i}
            title={exp.position}
            subtitle={exp.company}
            start={exp.start}
            end={exp.end}
            points={exp.responsibilities}
            tech={exp.tech}
            isLast={i === EXPERIENCE.length - 1}
          />
        ))}
      </div>
    </section>
  );
}
