import { useState } from "react";
import { INITIAL_MONKEYS } from "./data/monkeys";
import type { MonkeyCategory, MonkeyConfig, RolledTower } from "./types/btd6";
import { rollTeam } from "./utils/roulette";
import "./App.css";

const CATEGORIES: { key: MonkeyCategory; label: string }[] = [
  { key: "Primary", label: "Primária" },
  { key: "Military", label: "Militar" },
  { key: "Magic", label: "Mágico" },
  { key: "Support", label: "Suporte" },
];

function MonkeyImage({
  id,
  name,
  category,
}: {
  id: string;
  name: string;
  category: MonkeyCategory;
}) {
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

interface NumberStepperProps {
  label: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (newValue: number) => void;
}

function NumberStepper({
  label,
  value,
  min = 0,
  max,
  onChange,
}: NumberStepperProps) {
  const handleDecrement = () => {
    onChange(Math.max(min, value - 1));
  };

  const handleIncrement = () => {
    const next = value + 1;
    onChange(max !== undefined ? Math.min(max, next) : next);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const parsed = parseInt(e.target.value, 10);
    if (Number.isNaN(parsed)) {
      onChange(min);
      return;
    }
    const clampedMin = Math.max(min, parsed);
    onChange(max !== undefined ? Math.min(max, clampedMin) : clampedMin);
  };

  return (
    <div className="control-row">
      <span>{label}</span>
      <div className="stepper">
        <button
          type="button"
          className="stepper-btn"
          onClick={handleDecrement}
          disabled={value <= min}
          aria-label={`Diminuir ${label}`}
        >
          −
        </button>
        <input
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          value={value}
          onChange={handleInputChange}
        />
        <button
          type="button"
          className="stepper-btn"
          onClick={handleIncrement}
          disabled={max !== undefined && value >= max}
          aria-label={`Aumentar ${label}`}
        >
          +
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [monkeys, setMonkeys] = useState<MonkeyConfig[]>(INITIAL_MONKEYS);
  const [maxTotal, setMaxTotal] = useState<number>(5);
  const [results, setResults] = useState<RolledTower[]>([]);

  const updateMax = (id: string, value: number) => {
    const safeValue = Number.isNaN(value) ? 0 : Math.max(0, value);
    setMonkeys((prev) =>
      prev.map((m) => (m.id === id ? { ...m, max: safeValue } : m)),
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
      }),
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
            <h2 className={`category-title cat-border-${key.toLowerCase()}`}>
              {label}
            </h2>

            <div className="horizontal-list">
              {categoryMonkeys.map((monkey) => (
                <article
                  key={monkey.id}
                  className={`monkey-card ${monkey.max === 0 ? "disabled" : ""}`}
                >
                  <MonkeyImage
                    id={monkey.id}
                    name={monkey.name}
                    category={monkey.category}
                  />
                  <h3 className="monkey-name">{monkey.name}</h3>

                  <div className="controls">
                    <NumberStepper
                      label="Qtd. Máx"
                      value={monkey.max}
                      min={0}
                      onChange={(val) => updateMax(monkey.id, val)}
                    />
                    <NumberStepper
                      label="Cima"
                      value={monkey.paths[0]}
                      min={0}
                      max={5}
                      onChange={(val) => updatePathMax(monkey.id, 0, val)}
                    />
                    <NumberStepper
                      label="Meio"
                      value={monkey.paths[1]}
                      min={0}
                      max={5}
                      onChange={(val) => updatePathMax(monkey.id, 1, val)}
                    />
                    <NumberStepper
                      label="Baixo"
                      value={monkey.paths[2]}
                      min={0}
                      max={5}
                      onChange={(val) => updatePathMax(monkey.id, 2, val)}
                    />
                  </div>
                </article>
              ))}
            </div>
          </section>
        );
      })}

      <section className="spin-controls">
        <div className="total-stepper-wrapper">
          <NumberStepper
            label="Máx. de macacos:"
            value={maxTotal}
            min={1}
            onChange={setMaxTotal}
          />
        </div>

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
                <span className="result-path">{item.upgrades.join("-")}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
