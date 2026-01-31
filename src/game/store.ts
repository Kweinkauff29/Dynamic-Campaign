import { create } from 'zustand';
import type { GameState, Unit, Hex } from './types.ts';
import { v4 as uuidv4 } from 'uuid';

interface GameStore extends GameState {
    // Actions
    addUnit: (unit: Omit<Unit, 'id'>) => void;
    updateUnitPosition: (id: string, position: { x: number; y: number }) => void;
    tick: (deltaTime: number) => void;
}

// Hex Helper to generate a map
const generateMap = (radius: number): Record<string, Hex> => {
    const map: Record<string, Hex> = {};
    for (let q = -radius; q <= radius; q++) {
        const r1 = Math.max(-radius, -q - radius);
        const r2 = Math.min(radius, -q + radius);
        for (let r = r1; r <= r2; r++) {
            const s = -q - r;
            const key = `${q},${r}`;
            // Simple terrain gen:
            const control = Math.max(-100, Math.min(100, -q * 10));

            map[key] = {
                q, r, s,
                control,
                terrain: Math.random() > 0.9 ? 'MOUNTAIN' : 'PLAINS'
            };
        }
    }
    return map;
};

export const useGameStore = create<GameStore>((set) => ({
    money: 10000,
    time: 0,
    units: {},
    bases: {
        'base-1': {
            id: 'base-1',
            name: 'Batumi Airbase',
            position: { x: 100, y: 300 },
            side: 'BLUE',
            controlledBy: 'BLUE',
            rangeRadius: 50,
            q: -2, r: 0
        }
    },
    map: generateMap(15),

    addUnit: (unitData) => set((state) => {
        const id = uuidv4();
        return {
            units: {
                ...state.units,
                [id]: { ...unitData, id }
            }
        };
    }),

    updateUnitPosition: (id, pos) => set((state) => {
        const unit = state.units[id];
        if (!unit) return {}; // No change
        return {
            units: {
                ...state.units,
                [id]: { ...unit, position: pos }
            }
        };
    }),

    tick: (dt) => set((state) => ({
        time: state.time + dt
    }))
}));
