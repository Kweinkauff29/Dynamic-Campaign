
export type Side = 'BLUE' | 'OPFOR';

export type Position = {
  x: number;
  y: number;
};

export interface GameEntity {
  id: string;
  position: Position;
  side: Side;
}

export interface Hex {
  q: number; // Cubic coordinates
  r: number;
  s: number;
  control: number; // -100 (OPFOR) to 100 (BLUE)
  terrain: 'PLAINS' | 'MOUNTAIN' | 'WATER' | 'CITY';
}

export type UnitType = 'AIRCRAFT' | 'SAM' | 'GROUND' | 'SHIP';

export interface Unit extends GameEntity {
  type: UnitType;
  name: string;
  heading: number;
  speed: number;
  altitude: number;
}

export interface Base extends GameEntity {
  name: string;
  rangeRadius: number;
  controlledBy: Side;
  // Associated hex (optional, for convenience)
  q?: number;
  r?: number;
}

export interface GameState {
  money: number;
  time: number; // Game time in seconds or ticks
  units: Record<string, Unit>;
  bases: Record<string, Base>;
  map: Record<string, Hex>; // Key: "q,r"
}
