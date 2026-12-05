export type MonkeyCategory = 'Primary' | 'Military' | 'Magic' | 'Support';

export interface MonkeyConfig {
  id: string;
  name: string;
  category: MonkeyCategory;
  max: number;
  // [Nível máx. Cima, Nível máx. Meio, Nível máx. Baixo] (0 a 5)
  paths: [number, number, number];
}

export interface RolledTower {
  uid: string;
  monkey: MonkeyConfig;
  upgrades: [number, number, number];
}