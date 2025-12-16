import type { Equipment } from '../types';

const MOCK_EQUIPMENT: Equipment[] = [
    {
        id: 'e-001',
        name: 'Digital Thermometer',
        category: 'Diagnostic',
        description: 'High precision digital thermometer for clinical use.',
        imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400',
        stock: 50,
        unit: 'pcs',
        status: 'AVAILABLE'
    },
    {
        id: 'e-002',
        name: 'Stethoscope',
        category: 'Diagnostic',
        description: 'Professional grade stethoscope with tunable diaphragm.',
        imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=400',
        stock: 20,
        unit: 'pcs',
        status: 'AVAILABLE'
    },
    {
        id: 'e-003',
        name: 'Surgical Mask (Box)',
        category: 'PPE',
        description: '3-ply surgical masks, box of 50.',
        imageUrl: 'https://images.unsplash.com/photo-1586942593568-29361efcd571?auto=format&fit=crop&q=80&w=400',
        stock: 100,
        unit: 'box',
        status: 'AVAILABLE'
    },
    {
        id: 'e-004',
        name: 'Pulse Oximeter',
        category: 'Diagnostic',
        description: 'Fingertip pulse oximeter for SpO2 measurement.',
        imageUrl: 'https://images.unsplash.com/photo-1615486511262-c7b5c7f42b14?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        stock: 5,
        unit: 'pcs',
        status: 'LOW_STOCK'
    },
    {
        id: 'e-005',
        name: 'Latex Gloves (Box)',
        category: 'PPE',
        description: 'Disposable latex examination gloves, powder-free.',
        imageUrl: 'https://images.unsplash.com/photo-1587560699334-cc4da63c2549?auto=format&fit=crop&q=80&w=400',
        stock: 0,
        unit: 'box',
        status: 'OUT_OF_STOCK'
    },
    {
        id: 'e-006',
        name: 'Blood Pressure Monitor',
        category: 'Diagnostic',
        description: 'Automatic upper arm blood pressure monitor.',
        imageUrl: 'https://images.unsplash.com/photo-1631548028771-55db0733a41e?auto=format&fit=crop&q=80&w=400',
        stock: 12,
        unit: 'pcs',
        status: 'AVAILABLE'
    }
];

export const equipmentService = {
    getAll: async (): Promise<Equipment[]> => {
        await new Promise(resolve => setTimeout(resolve, 600));
        return MOCK_EQUIPMENT;
    },

    getById: async (id: string): Promise<Equipment | undefined> => {
        await new Promise(resolve => setTimeout(resolve, 300));
        return MOCK_EQUIPMENT.find(e => e.id === id);
    },

    updateStock: async (id: string, quantity: number): Promise<void> => {
        // Mock stock update
        const item = MOCK_EQUIPMENT.find(e => e.id === id);
        if (item) {
            item.stock -= quantity;
            if (item.stock <= 0) item.status = 'OUT_OF_STOCK';
            else if (item.stock < 10) item.status = 'LOW_STOCK';
        }
    },

    create: async (data: Omit<Equipment, 'id'>): Promise<Equipment> => {
        await new Promise(resolve => setTimeout(resolve, 800));
        const newItem: Equipment = {
            ...data,
            id: `e-${Date.now()}`
        };
        MOCK_EQUIPMENT.push(newItem);
        return newItem;
    },

    update: async (id: string, data: Partial<Equipment>): Promise<Equipment> => {
        await new Promise(resolve => setTimeout(resolve, 600));
        const index = MOCK_EQUIPMENT.findIndex(e => e.id === id);
        if (index !== -1) {
            MOCK_EQUIPMENT[index] = { ...MOCK_EQUIPMENT[index], ...data };
            return MOCK_EQUIPMENT[index];
        }
        throw new Error('Equipment not found');
    },

    delete: async (id: string): Promise<void> => {
        await new Promise(resolve => setTimeout(resolve, 500));
        const index = MOCK_EQUIPMENT.findIndex(e => e.id === id);
        if (index !== -1) {
            MOCK_EQUIPMENT.splice(index, 1);
        }
    }
};
