import type { ReactNode } from 'react';

export function PracticeGrid({ children }: { children: ReactNode }) {
  return <div className="docs-practice-grid">{children}</div>;
}

interface PracticeCardProps {
  lead?: ReactNode;
  children: ReactNode;
}

export function PracticeCard({ lead, children }: PracticeCardProps) {
  return (
    <div className="docs-practice-card">
      <p>
        {lead ? <strong>{lead} </strong> : null}
        {children}
      </p>
    </div>
  );
}
