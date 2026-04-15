import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type AuthShellProps = {
  title: string;
  subtitle: string;
  alternatePath: string;
  alternateText: string;
  children: ReactNode;
};

export const AuthShell = ({
  title,
  subtitle,
  alternatePath,
  alternateText,
  children
}: AuthShellProps) => (
  <div className="auth-shell">
    <div className="hero-panel">
      <p className="eyebrow">WanderOn Assignment</p>
      <h1>{title}</h1>
      <p>{subtitle}</p>
      <ul className="hero-points">
        <li>JWT-based authentication with secure cookies</li>
        <li>Protected dashboard access after login</li>
        <li>Validation, hashing, and sanitized inputs</li>
      </ul>
    </div>
    <div className="card">
      {children}
      <p className="muted-text">
        <Link to={alternatePath}>{alternateText}</Link>
      </p>
    </div>
  </div>
);

