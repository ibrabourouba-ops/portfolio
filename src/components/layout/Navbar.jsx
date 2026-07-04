import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "../../constants";
import { useActiveSection } from "../../hooks/useActiveSection";
import { ThemeToggle } from "../buttons/ThemeToggle";
import { CommandPalette } from "./CommandPalette";
import { Button } from "../ui/Button";
import { cn } from "../../lib/utils";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = useActiveSection(NAV_LINKS.map((l) => l.id));

  function handleNavClick(id) {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <header className="fixed top-0 z-40 w-full">
      <nav
        className="mx-auto mt-3 flex w-[95%] max-w-6xl items-center justify-between rounded-full glass border border-ink/10 dark:border-white/10 px-4 py-2.5 shadow-sm"
        aria-label="Primary"
      >
        <button
          onClick={() => handleNavClick("home")}
          className="font-display text-lg font-semibold tracking-tight text-ink dark:text-paper"
        >
          {SITE.name.split(" ")[0]}<span className="text-primary">.</span>
        </button>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => handleNavClick(link.id)}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                  activeId === link.id
                    ? "text-primary"
                    : "text-ink/60 dark:text-paper/60 hover:text-ink dark:hover:text-paper"
                )}
                aria-current={activeId === link.id ? "page" : undefined}
              >
                {link.label}
                {activeId === link.id && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-primary/10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <CommandPalette />
          <ThemeToggle />
          <Button size="sm" className="hidden sm:inline-flex" onClick={() => handleNavClick("contact")}>
            Let's talk
          </Button>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink dark:text-paper lg:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mx-auto mt-2 w-[95%] max-w-6xl rounded-3xl glass border border-ink/10 dark:border-white/10 p-4 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleNavClick(link.id)}
                    className={cn(
                      "block w-full rounded-xl px-4 py-3 text-left text-sm font-medium",
                      activeId === link.id
                        ? "bg-primary/10 text-primary"
                        : "text-ink/70 dark:text-paper/70"
                    )}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
