import type { ReactNode } from 'react';

interface InfoCardProps {
  title: ReactNode;
  children: ReactNode;
}

export function InfoCard({ title, children }: InfoCardProps) {
  return (
    <div className="docs-card">
      <p className="docs-card-title">{title}</p>
      <p className="docs-card-body">{children}</p>
    </div>
  );
}

export function InfoCardGrid({ children }: { children: ReactNode }) {
  return <div className="docs-card-grid">{children}</div>;
}
