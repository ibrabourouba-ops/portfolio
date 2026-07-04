import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="font-mono text-sm text-primary">404</p>
      <h1 className="font-display text-3xl font-bold text-ink dark:text-paper">Page not found</h1>
      <p className="max-w-sm text-sm text-ink/60 dark:text-paper/60">
        The page you're looking for doesn't exist or has moved.
      </p>
      <Button as={Link} to="/">
        Back to home
      </Button>
    </main>
  );
}
