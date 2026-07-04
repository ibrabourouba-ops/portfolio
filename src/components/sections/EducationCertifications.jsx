import { Reveal, StaggerGroup, staggerItem } from "../animations/Reveal";
import { TimelineItem } from "../cards/TimelineItem";
import { CertificationCard } from "../cards/CertificationCard";
import { EDUCATION, CERTIFICATIONS } from "../../data/experience";
import { motion } from "framer-motion";

export function EducationCertifications() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-6 py-28">
      <div className="grid gap-16 lg:grid-cols-2">
        <div>
          <Reveal>
            <p className="font-mono text-sm text-primary">Education</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink dark:text-paper">
              Academic background
            </h2>
          </Reveal>

          <div className="mt-10">
            {EDUCATION.map((edu, i) => (
              <TimelineItem
                key={edu.id}
                index={i}
                title={edu.degree}
                subtitle={`${edu.school} · GPA ${edu.gpa}`}
                start={edu.start}
                end={edu.end}
                points={edu.achievements}
                isLast={i === EDUCATION.length - 1}
              />
            ))}
          </div>
        </div>

        <div>
          <Reveal>
            <p className="font-mono text-sm text-primary">Certifications</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink dark:text-paper">
              Credentials
            </h2>
          </Reveal>

          <StaggerGroup className="mt-10 space-y-4">
            {CERTIFICATIONS.map((cert) => (
              <motion.div key={cert.id} variants={staggerItem}>
                <CertificationCard certification={cert} />
              </motion.div>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
