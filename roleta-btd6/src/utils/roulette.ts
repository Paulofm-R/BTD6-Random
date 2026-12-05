import type { MonkeyConfig, RolledTower } from '../types/btd6';

function isValidCombo(
  [top, mid, bot]: [number, number, number],
  maxPaths: [number, number, number]
): boolean {
  if (top > maxPaths[0] || mid > maxPaths[1] || bot > maxPaths[2]) {
    return false;
  }

  const activePaths = [top, mid, bot].filter((lvl) => lvl > 0).length;
  const mainPaths = [top, mid, bot].filter((lvl) => lvl > 2).length;

  return activePaths <= 2 && mainPaths <= 1;
}

function getValidUpgrades(maxPaths: [number, number, number]): [number, number, number] {
  const validCombos: [number, number, number][] = [];

  for (let top = 0; top <= maxPaths[0]; top++) {
    for (let mid = 0; mid <= maxPaths[1]; mid++) {
      for (let bot = 0; bot <= maxPaths[2]; bot++) {
        if (isValidCombo([top, mid, bot], maxPaths)) {
          validCombos.push([top, mid, bot]);
        }
      }
    }
  }

  // Mantém apenas as combinações que já estão no máximo possível
  const maxedCombos = validCombos.filter(([top, mid, bot]) => {
    const canUpgradeTop = isValidCombo([top + 1, mid, bot], maxPaths);
    const canUpgradeMid = isValidCombo([top, mid + 1, bot], maxPaths);
    const canUpgradeBot = isValidCombo([top, mid, bot + 1], maxPaths);

    return !canUpgradeTop && !canUpgradeMid && !canUpgradeBot;
  });

  const randomIndex = Math.floor(Math.random() * maxedCombos.length);
  return maxedCombos[randomIndex] ?? [0, 0, 0];
}

export function rollTeam(monkeys: MonkeyConfig[], maxTotalMonkeys: number): RolledTower[] {
  // Cria uma "urna" com cada macaco repetido até ao seu limite máximo
  const pool: MonkeyConfig[] = [];
  for (const monkey of monkeys) {
    for (let i = 0; i < monkey.max; i++) {
      pool.push(monkey);
    }
  }

  // Baralha a urna (Fisher-Yates)
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  const count = Math.min(Math.max(0, maxTotalMonkeys), pool.length);
  const selected = pool.slice(0, count);

  return selected.map((monkey, index) => ({
    uid: `${monkey.id}-${index}-${Date.now()}`,
    monkey,
    upgrades: getValidUpgrades(monkey.paths),
  }));
}