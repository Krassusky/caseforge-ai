import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-border py-8 text-center">
      <p className="text-sm text-text-secondary">
        Built by{' '}
        <span className="font-medium text-text-primary">Guilherme Menegatti</span>
        {' — '}AI Transformation Consultant
      </p>
      <p className="mt-2 text-xs text-text-secondary/70">
        CaseForge AI &copy; {new Date().getFullYear()}
      </p>
    </footer>
  );
}

export function Header() {
  return (
    <header className="border-b border-border bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">
            CF
          </div>
          <span className="text-lg font-semibold text-text-primary">CaseForge AI</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Link
            to="/generate"
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
          >
            Generate Case
          </Link>
        </nav>
      </div>
    </header>
  );
}
