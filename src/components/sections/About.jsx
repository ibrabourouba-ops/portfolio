import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Target } from "lucide-react";
import { Reveal, StaggerGroup, staggerItem } from "../animations/Reveal";
import { Card } from "../ui/Card";
import { STATS } from "../../data/experience";
import { useInView } from "../../hooks/useInView";

function StatCounter({ value, label }) {
  const [ref, isInView] = useInView({ threshold: 0.4 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 1200;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-3xl font-bold text-gradient sm:text-4xl">{count}+</p>
      <p className="mt-1 text-xs text-ink/50 dark:text-paper/50">{label}</p>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <p className="font-mono text-sm text-primary">About</p>
        <h2 className="mt-2 font-display text-3xl font-bold text-ink dark:text-paper sm:text-4xl">
          The engineer behind the code
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        <Reveal direction="right">
          <p className="text-base leading-relaxed text-ink/65 dark:text-paper/65">
            I'm a full-stack engineer who cares as much about the quality of the code no one sees
            as the polish of the interface everyone does. Over the past six years I've worked
            across startups and larger product teams, shipping everything from real-time
            dashboards to AI-powered writing tools.
          </p>
          <p className="mt-4 text-base leading-relaxed text-ink/65 dark:text-paper/65">
            My approach is simple: understand the problem deeply, choose boring technology where
            it counts, and invest in the parts that are expensive to redo later — data models,
            APIs, and accessibility. Outside of work, I write about engineering practices and
            mentor early-career developers.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { icon: Briefcase, label: "6 years building production software" },
              { icon: GraduationCap, label: "M.Sc. in Computer Science" },
              { icon: Target, label: "Focused on DX, performance & accessibility" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-start gap-2.5">
                <Icon size={18} className="mt-0.5 shrink-0 text-primary" />
                <p className="text-sm text-ink/60 dark:text-paper/60">{label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal direction="left">
          <Card className="p-8">
            <StaggerGroup className="grid grid-cols-2 gap-8">
              {STATS.map((stat) => (
                <motion.div key={stat.id} variants={staggerItem}>
                  <StatCounter value={stat.value} label={stat.label} />
                </motion.div>
              ))}
            </StaggerGroup>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
