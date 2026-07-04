import { motion } from "framer-motion";
import { Reveal, StaggerGroup, staggerItem } from "../animations/Reveal";
import { ServiceCard } from "../cards/ServiceCard";
import { SERVICES } from "../../data/experience";

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <p className="font-mono text-sm text-primary">Services</p>
        <h2 className="mt-2 font-display text-3xl font-bold text-ink dark:text-paper sm:text-4xl">
          How I can help
        </h2>
      </Reveal>

      <StaggerGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <motion.div key={service.id} variants={staggerItem}>
            <ServiceCard service={service} />
          </motion.div>
        ))}
      </StaggerGroup>
    </section>
  );
}
