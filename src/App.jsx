import { useMemo, useState } from "react";
import "./App.css";

export default function App() {
  const [count, setCount] = useState(0);

  const doubled = useMemo(() => count * 2, [count]);

  return (
    <div className="app">
      <header className="header">
        <div className="badge">React</div>
        <div className="badge secondary">Vite</div>
      </header>

      <main className="card">
        <h1>React + Vite</h1>
        <p className="muted">
          Edit <code>src/App.jsx</code> and save to test HMR.
        </p>

        <div className="controls">
          <button type="button" onClick={() => setCount((c) => c - 1)}>
            -
          </button>
          <div className="count">
            <div className="label">count</div>
            <div className="value">{count}</div>
            <div className="hint">doubled: {doubled}</div>
          </div>
          <button type="button" onClick={() => setCount((c) => c + 1)}>
            +
          </button>
        </div>
      </main>

      <footer className="footer">
        <a href="https://vite.dev" target="_blank" rel="noreferrer">
          Vite docs
        </a>
        <span className="dot" />
        <a href="https://react.dev" target="_blank" rel="noreferrer">
          React docs
        </a>
      </footer>
    </div>
  );
}

