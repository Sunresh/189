interface DataStructure {
    key: string;
    value: any;
    timestamp: number;
}

// Session storage wrapper - Synchronous version
class SessionStorageDB {
    private storage: Storage | null;

    constructor() {
        // Check if we are in a browser environment
        if (typeof window !== 'undefined' && window.sessionStorage) {
            this.storage = window.sessionStorage;
        } else {
            this.storage = null;
        }
    }

    // Helper to get all items as DataStructure array
    private getAllItems(): DataStructure[] {
        if (!this.storage) return [];
        
        const items: DataStructure[] = [];
        for (let i = 0; i < this.storage.length; i++) {
            const key = this.storage.key(i);
            if (key) {
                const item = this.getItem(key);
                if (item) items.push(item);
            }
        }
        return items;
    }

    // Helper to get single item
    private getItem(key: string): DataStructure | null {
        if (!this.storage) return null;
        
        const item = this.storage.getItem(key);
        if (item) {
            try {
                return JSON.parse(item) as DataStructure;
            } catch {
                return null;
            }
        }
        return null;
    }

    // Helper to set item
    private setItem(key: string, data: DataStructure): void {
        if (this.storage) {
            this.storage.setItem(key, JSON.stringify(data));
        }
    }

    // CRUD operations - Synchronous
    createRow(key: string, value: any): void {
        const data: DataStructure = {
            key,
            value,
            timestamp: Date.now()
        };
        this.setItem(key, data);
    }

    getByKey(key: string): any | null {
        const item = this.getItem(key);
        return item ? item.value : null;
    }

    deleteByKey(key: string): void {
        if (this.storage) {
            this.storage.removeItem(key);
        }
    }

    updateRow(key: string, value: any): void {
        const existingItem = this.getItem(key);
        if (existingItem) {
            const updatedData: DataStructure = {
                ...existingItem,
                value,
                timestamp: Date.now()
            };
            this.setItem(key, updatedData);
        } else {
            // If item doesn't exist, create it
            this.createRow(key, value);
        }
    }

    listAll(): DataStructure[] {
        return this.getAllItems();
    }

    clearAll(): void {
        if (this.storage) {
            this.storage.clear();
        }
    }

    // Get raw session storage item (without parsing)
    getRawItem(key: string): string | null {
        if (!this.storage) return null;
        return this.storage.getItem(key);
    }

    // Check if key exists
    hasKey(key: string): boolean {
        if (!this.storage) return false;
        return this.storage.getItem(key) !== null;
    }

    // Get all keys
    getAllKeys(): string[] {
        if (!this.storage) return [];
        
        const keys: string[] = [];
        for (let i = 0; i < this.storage.length; i++) {
            const key = this.storage.key(i);
            if (key) keys.push(key);
        }
        return keys;
    }

    // Get storage size (number of items)
    size(): number {
        if (!this.storage) return 0;
        return this.storage.length;
    }
}

// Create a single instance
export const sessionDB = new SessionStorageDB();

// Export synchronous functions for direct use
export const createRow = (key: string, value: any): void => {
    sessionDB.createRow(key, value);
};

export const getByKey = (key: string): any | null => {
    return sessionDB.getByKey(key);
};

export const deleteByKey = (key: string): void => {
    sessionDB.deleteByKey(key);
};

export const updateRow = (key: string, value: any): void => {
    sessionDB.updateRow(key, value);
};

export const listAll = (): DataStructure[] => {
    return sessionDB.listAll();
};

export const clearAll = (): void => {
    sessionDB.clearAll();
};

// Additional utility exports
export const hasKey = (key: string): boolean => {
    return sessionDB.hasKey(key);
};

export const getAllKeys = (): string[] => {
    return sessionDB.getAllKeys();
};

export const getSize = (): number => {
    return sessionDB.size();
};