import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, MessageSquare } from "lucide-react";
import { SITE } from "../../constants";
import { SOCIALS } from "../../data/socials";
import { Button } from "../ui/Button";

const HeroScene = lazy(() =>
  import("../animations/HeroScene").then((mod) => ({ default: mod.HeroScene }))
);

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-28">
      <div className="absolute inset-0 -z-10 bg-mesh dark:opacity-60" aria-hidden="true" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.p variants={item} className="font-mono text-sm text-primary">
            Hi, I'm {SITE.name.split(" ")[0]} —
          </motion.p>

          <motion.h1 variants={item} className="mt-3 font-display text-4xl font-bold leading-[1.1] text-ink dark:text-paper sm:text-5xl lg:text-6xl">
            {SITE.role.split(" ").slice(0, -1).join(" ")}{" "}
            <span className="text-gradient">{SITE.role.split(" ").slice(-1)}</span>
          </motion.h1>

          <motion.p variants={item} className="mt-5 max-w-lg text-base leading-relaxed text-ink/60 dark:text-paper/60 sm:text-lg">
            {SITE.tagline} I turn complex problems into simple, well-tested, maintainable software.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-4">
            <Button as="a" href={SITE.resumeUrl} download size="lg">
              <Download size={17} /> Download CV
            </Button>
            <Button
              as="a"
              href="#contact"
              variant="outline"
              size="lg"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <MessageSquare size={17} /> Contact me
            </Button>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex items-center gap-4">
            {SOCIALS.map(({ id, label, href, icon: Icon }) => (
              <a
                key={id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-ink/50 dark:text-paper/50 transition-colors hover:text-primary"
              >
                <Icon size={19} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        <div className="relative mx-auto aspect-square w-full max-w-md">
          <Suspense fallback={<div className="absolute inset-0 animate-pulse rounded-full bg-primary/5" />}>
            <HeroScene />
          </Suspense>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="glass absolute bottom-2 left-1/2 w-[88%] -translate-x-1/2 rounded-2xl border border-ink/10 p-4 dark:border-white/10 animate-float"
          >
            <p className="flex items-center gap-2 font-mono text-xs text-ink/50 dark:text-paper/50">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {SITE.availability}
            </p>
            <dl className="mt-3 grid grid-cols-2 gap-3 font-mono text-xs">
              <div>
                <dt className="text-ink/40 dark:text-paper/40">focus</dt>
                <dd className="text-ink/80 dark:text-paper/80">React · Node · Cloud</dd>
              </div>
              <div>
                <dt className="text-ink/40 dark:text-paper/40">based in</dt>
                <dd className="text-ink/80 dark:text-paper/80">{SITE.location}</dd>
              </div>
            </dl>
          </motion.div>
        </div>
      </div>

      <motion.button
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ink/40 dark:text-paper/40 hover:text-primary"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        aria-label="Scroll to About section"
      >
        <ArrowDown size={22} />
      </motion.button>
    </section>
  );
}
