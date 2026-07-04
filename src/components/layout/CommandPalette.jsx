import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "../ui/Dialog";
import { NAV_LINKS } from "../../constants";
import { Search, ArrowRight } from "lucide-react";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    function handleKeyDown(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const results = NAV_LINKS.filter((link) =>
    link.label.toLowerCase().includes(query.toLowerCase())
  );

  function goTo(id) {
    setOpen(false);
    setQuery("");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="hidden items-center gap-2 rounded-full border border-ink/10 dark:border-white/10 px-3 py-1.5 text-xs text-ink/50 dark:text-paper/50 hover:text-ink dark:hover:text-paper md:flex"
        aria-label="Open command palette"
      >
        <Search size={14} />
        <span>Search</span>
        <kbd className="rounded border border-ink/10 dark:border-white/10 px-1.5 py-0.5 font-mono text-[10px]">⌘K</kbd>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md p-0 overflow-hidden">
          <DialogTitle className="sr-only">Jump to section</DialogTitle>
          <div className="flex items-center gap-2 border-b border-ink/10 dark:border-white/10 px-4 py-3">
            <Search size={16} className="text-ink/40 dark:text-paper/40" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Jump to a section…"
              className="w-full bg-transparent text-sm text-ink dark:text-paper placeholder:text-ink/40 dark:placeholder:text-paper/40 focus:outline-none"
            />
          </div>
          <ul className="max-h-72 overflow-y-auto p-2">
            {results.length === 0 && (
              <li className="px-3 py-6 text-center text-sm text-ink/40 dark:text-paper/40">No matches.</li>
            )}
            {results.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => goTo(link.id)}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm text-ink/80 dark:text-paper/80 hover:bg-ink/5 dark:hover:bg-white/10"
                >
                  {link.label}
                  <ArrowRight size={14} className="opacity-40" />
                </button>
              </li>
            ))}
          </ul>
        </DialogContent>
      </Dialog>
    </>
  );
}
