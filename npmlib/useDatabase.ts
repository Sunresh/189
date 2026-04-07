import Dexie, { type Table } from 'dexie';

interface Row {
  key: string;
  value: any;
  timestamp: number;
}

class LocalDB extends Dexie {
  rows!: Table<Row>;
  constructor() {
    super('LocalDatabase');
    this.version(1).stores({ rows: 'key, timestamp' });
  }
}

const db = new LocalDB();

export const dbget  = (key: string)              => db.rows.get(key).then(r => r?.value ?? null);
export const dbset  = (key: string, value: any)  => db.rows.put({ key, value, timestamp: Date.now() });
export const dbdel  = (key: string)              => db.rows.delete(key);
export const dblist = ()                         => db.rows.toArray();