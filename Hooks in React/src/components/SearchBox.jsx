import { useState, useEffect, useRef } from 'react';

export default function SearchBox() {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);      // ref to the DOM <input> element
  const renderCount = useRef(0);      // mutable counter — won't trigger re-renders

  // Increment on every render (runs synchronously in the component body)
  renderCount.current += 1;

  useEffect(() => {
    // Auto-focus the input when the component first mounts
    inputRef.current?.focus();
  }, []);

  return (
    <section className="card">
      <h2 className="card-title">Search Box <span className="hook-badge">useRef</span></h2>
      <input
        ref={inputRef}
        className="text-input"
        type="text"
        placeholder="Start typing to search..."
        value={query}
        onChange={e => setQuery(e.target.value)}
      />
      <div className="search-meta">
        {query ? (
          <p className="search-preview">You typed: <strong>{query}</strong></p>
        ) : (
          <p className="empty-state">The cursor should already be here on load.</p>
        )}
        <p className="render-count">
          Renders: <span className="render-badge">{renderCount.current}</span>
          <span className="render-note"> — ref updates don't cause re-renders</span>
        </p>
      </div>
    </section>
  );
}
