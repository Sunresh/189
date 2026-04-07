import Dexie, { type Table } from 'dexie';

interface KeyboardPosition {
  id: string; // 'keyboard-position' (single record)
  x: number;
  y: number;
  timestamp: number;
}

class KeyboardDB extends Dexie {
  positions!: Table<KeyboardPosition>;

  constructor() {
    super('CustomKeyboardDB');
    this.version(1).stores({
      positions: 'id, timestamp' // id is primary key
    });
  }
}

export const db = new KeyboardDB();

export const savePosition = async (x: number, y: number): Promise<void> => {
  await db.positions.put({
    id: 'keyboard-position',
    x,
    y,
    timestamp: Date.now()
  });
};

export const loadPosition = async (): Promise<{x: number, y: number} | null> => {
  const pos = await db.positions.get('keyboard-position');
  return pos ? { x: pos.x, y: pos.y } : null;
};

export const deletePosition = async (): Promise<void> => {
  await db.positions.delete('keyboard-position');
};
