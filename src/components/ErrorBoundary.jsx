import { Component } from "react";
import { AlertTriangle } from "lucide-react";

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Section failed to render:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-6 py-20 text-center">
            <AlertTriangle className="text-primary" size={28} />
            <p className="font-display text-lg font-semibold text-ink dark:text-paper">
              This section couldn't load.
            </p>
            <p className="text-sm text-ink/50 dark:text-paper/50">
              Please refresh the page. If the issue continues, the rest of the site is still available.
            </p>
          </div>
        )
      );
    }
    return this.props.children;
  }
}
