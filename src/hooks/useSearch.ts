import { useEffect, useMemo, useRef, useState } from 'react';
import { SEARCH_INDEX } from '../data/searchIndex';

const MAX_RESULTS = 10;

export function useSearch() {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return SEARCH_INDEX.filter((entry) =>
      `${entry.t} ${entry.m}`.toLowerCase().includes(q)
    ).slice(0, MAX_RESULTS);
  }, [query]);

  const clear = () => setQuery('');

  return {
    query,
    setQuery,
    inputRef,
    results,
    showResults: query.trim().length > 0,
    noResults: query.trim().length > 0 && results.length === 0,
    clear,
  };
}
