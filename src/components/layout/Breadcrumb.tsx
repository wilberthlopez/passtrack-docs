import { Link } from 'react-router-dom';

export function Breadcrumb({ current }: { current: string }) {
  return (
    <p className="docs-breadcrumb">
      <Link to="/">Documentación</Link>
      <span className="sep">›</span>
      <span className="current">{current}</span>
    </p>
  );
}
