import { useState } from 'react';
import { INITIAL_MONKEYS } from './data/monkeys';
import type { MonkeyCategory, MonkeyConfig, RolledTower } from './types/btd6';
import { rollTeam } from './utils/roulette';
import './App.css';

const CATEGORIES: { key: MonkeyCategory; label: string }[] = [
  { key: 'Primary', label: 'Primária' },
  { key: 'Military', label: 'Militar' },
  { key: 'Magic', label: 'Mágico' },
  { key: 'Support', label: 'Suporte' },
];

function MonkeyImage({ id, name, category }: { id: string; name: string; category: MonkeyCategory }) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div className={`monkey-fallback cat-${category.toLowerCase()}`}>
        {name.slice(0, 2).toUpperCase()}
      </div>
    );
  }

  return (
    <img
      src={`/monkeys/${id}.png`}
      alt={name}
      className="monkey-img"
      onError={() => setImgError(true)}
    />
  );
}

export default function App() {
  const [monkeys, setMonkeys] = useState<MonkeyConfig[]>(INITIAL_MONKEYS);
  const [maxTotal, setMaxTotal] = useState<number>(5);
  const [results, setResults] = useState<RolledTower[]>([]);

  const updateMax = (id: string, value: number) => {
    const safeValue = Number.isNaN(value) ? 0 : Math.max(0, value);
    setMonkeys((prev) =>
      prev.map((m) => (m.id === id ? { ...m, max: safeValue } : m))
    );
  };

  const updatePathMax = (id: string, pathIndex: 0 | 1 | 2, value: number) => {
    const clamped = Math.min(5, Math.max(0, Number.isNaN(value) ? 0 : value));
    setMonkeys((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;
        const nextPaths: [number, number, number] = [...m.paths];
        nextPaths[pathIndex] = clamped;
        return { ...m, paths: nextPaths };
      })
    );
  };

  const handleSpin = () => {
    setResults(rollTeam(monkeys, maxTotal));
  };

  return (
    <main className="app-container">
      <header className="app-header">
        <h1>Roleta Personalizada BTD6</h1>
      </header>

      {CATEGORIES.map(({ key, label }) => {
        const categoryMonkeys = monkeys.filter((m) => m.category === key);

        return (
          <section key={key} className="category-section">
            <h2 className={`category-title cat-border-${key.toLowerCase()}`}>{label}</h2>

            <div className="horizontal-list">
              {categoryMonkeys.map((monkey) => (
                <article
                  key={monkey.id}
                  className={`monkey-card ${monkey.max === 0 ? 'disabled' : ''}`}
                >
                  <MonkeyImage id={monkey.id} name={monkey.name} category={monkey.category} />
                  <h3 className="monkey-name">{monkey.name}</h3>

                  <div className="controls">
                    <label className="control-row">
                      <span>Qtd. Máx</span>
                      <input
                        type="number"
                        min={0}
                        value={monkey.max}
                        onChange={(e) => updateMax(monkey.id, parseInt(e.target.value, 10))}
                      />
                    </label>

                    <label className="control-row">
                      <span>Cima</span>
                      <input
                        type="number"
                        min={0}
                        max={5}
                        value={monkey.paths[0]}
                        onChange={(e) => updatePathMax(monkey.id, 0, parseInt(e.target.value, 10))}
                      />
                    </label>

                    <label className="control-row">
                      <span>Meio</span>
                      <input
                        type="number"
                        min={0}
                        max={5}
                        value={monkey.paths[1]}
                        onChange={(e) => updatePathMax(monkey.id, 1, parseInt(e.target.value, 10))}
                      />
                    </label>

                    <label className="control-row">
                      <span>Baixo</span>
                      <input
                        type="number"
                        min={0}
                        max={5}
                        value={monkey.paths[2]}
                        onChange={(e) => updatePathMax(monkey.id, 2, parseInt(e.target.value, 10))}
                      />
                    </label>
                  </div>
                </article>
              ))}
            </div>
          </section>
        );
      })}

      <section className="spin-controls">
        <label className="total-input-label">
          <span>Máximo de macacos no sorteio:</span>
          <input
            type="number"
            min={1}
            value={maxTotal}
            onChange={(e) => setMaxTotal(Math.max(1, parseInt(e.target.value, 10) || 1))}
          />
        </label>

        <button type="button" className="spin-button" onClick={handleSpin}>
          Rodar
        </button>
      </section>

      {results.length > 0 && (
        <section className="results-section">
          <h2>Equipa Sorteada</h2>
          <div className="horizontal-list results-list">
            {results.map((item) => (
              <div key={item.uid} className="result-card">
                <MonkeyImage
                  id={item.monkey.id}
                  name={item.monkey.name}
                  category={item.monkey.category}
                />
                <span className="result-name">{item.monkey.name}</span>
                <span className="result-path">{item.upgrades.join('-')}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}