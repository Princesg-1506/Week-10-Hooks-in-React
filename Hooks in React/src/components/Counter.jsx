import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <section className="card">
      <h2 className="card-title">Counter <span className="hook-badge">useState</span></h2>
      <p className="count-display">{count}</p>
      <div className="btn-row">
        <button className="btn btn-secondary" onClick={() => setCount(c => c - 1)}>− Decrement</button>
        <button className="btn btn-ghost" onClick={() => setCount(0)}>Reset</button>
        <button className="btn btn-primary" onClick={() => setCount(c => c + 1)}>+ Increment</button>
      </div>
    </section>
  );
}
