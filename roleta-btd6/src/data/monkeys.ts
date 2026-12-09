import type { MonkeyConfig } from '../types/btd6';

export const INITIAL_MONKEYS: MonkeyConfig[] = [
    // --- PRIMARY ---
    { id: 'dart', name: 'Dart Monkey', category: 'Primary', max: 3, paths: [5, 5, 5] },
    { id: 'boomerang', name: 'Boomerang Monkey', category: 'Primary', max: 3, paths: [5, 5, 5] },
    { id: 'bomb', name: 'Bomb Shooter', category: 'Primary', max: 3, paths: [5, 5, 5] },
    { id: 'tack', name: 'Tack Shooter', category: 'Primary', max: 3, paths: [5, 5, 5] },
    { id: 'ice', name: 'Ice Monkey', category: 'Primary', max: 3, paths: [5, 5, 5] },
    { id: 'glue', name: 'Glue Gunner', category: 'Primary', max: 3, paths: [5, 5, 5] },
    { id: 'desperado', name: 'Desperado', category: 'Primary', max: 3, paths: [5, 5, 5] },

    // --- MILITARY ---
    { id: 'sniper', name: 'Sniper Monkey', category: 'Military', max: 3, paths: [5, 5, 5] },
    { id: 'sub', name: 'Monkey Sub', category: 'Military', max: 3, paths: [5, 5, 5] },
    { id: 'buccaneer', name: 'Monkey Buccaneer', category: 'Military', max: 3, paths: [5, 5, 5] },
    { id: 'ace', name: 'Monkey Ace', category: 'Military', max: 3, paths: [5, 5, 5] },
    { id: 'heli', name: 'Heli Pilot', category: 'Military', max: 3, paths: [5, 5, 5] },
    { id: 'mortar', name: 'Mortar Monkey', category: 'Military', max: 3, paths: [5, 5, 5] },
    { id: 'dartling', name: 'Dartling Gunner', category: 'Military', max: 3, paths: [5, 5, 5] },

    // --- MAGIC ---
    { id: 'wizard', name: 'Wizard Monkey', category: 'Magic', max: 3, paths: [5, 5, 5] },
    { id: 'super', name: 'Super Monkey', category: 'Magic', max: 3, paths: [5, 5, 5] },
    { id: 'ninja', name: 'Ninja Monkey', category: 'Magic', max: 3, paths: [5, 5, 5] },
    { id: 'alchemist', name: 'Alchemist', category: 'Magic', max: 3, paths: [5, 5, 5] },
    { id: 'druid', name: 'Druid', category: 'Magic', max: 3, paths: [5, 5, 5] },
    { id: 'mermonkey', name: 'Mermonkey', category: 'Magic', max: 3, paths: [5, 5, 5] },
    { id: 'skywarden', name: 'Skywarden', category: 'Magic', max: 3, paths: [5, 5, 5] },

    // --- SUPPORT ---
    { id: 'farm', name: 'Banana Farm', category: 'Support', max: 3, paths: [5, 5, 5] },
    { id: 'spike', name: 'Spike Factory', category: 'Support', max: 3, paths: [5, 5, 5] },
    { id: 'village', name: 'Monkey Village', category: 'Support', max: 3, paths: [5, 5, 5] },
    { id: 'engineer', name: 'Engineer Monkey', category: 'Support', max: 3, paths: [5, 5, 5] },
    { id: 'beast', name: 'Beast Handler', category: 'Support', max: 3, paths: [5, 5, 5] },
    { id: 'bloonscrapper', name: 'Bloonscrapper', category: 'Support', max: 3, paths: [5, 5, 5] },
];