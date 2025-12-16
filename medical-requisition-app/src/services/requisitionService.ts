import type { Requisition, RequisitionStatus } from '../types';

const MOCK_REQUISITIONS: Requisition[] = [
    {
        id: 'req-001',
        requesterId: 'u-001',
        requesterName: 'Somchai Staff',
        requestDate: '2023-11-20T10:30:00Z',
        status: 'APPROVED',
        items: [
            { equipmentId: 'e-001', equipmentName: 'Digital Thermometer', quantity: 2 },
            { equipmentId: 'e-002', equipmentName: 'Stethoscope', quantity: 1 }
        ],
        reason: 'Routine checkup supply',
        approverId: 'u-002',
        approvalDate: '2023-11-21T09:00:00Z'
    },
    {
        id: 'req-002',
        requesterId: 'u-001',
        requesterName: 'Somchai Staff',
        requestDate: '2023-12-05T14:15:00Z',
        status: 'PENDING',
        items: [
            { equipmentId: 'e-003', equipmentName: 'Surgical Mask (Box)', quantity: 5 }
        ],
        reason: 'Low stock alert in Ward 3'
    },
    {
        id: 'req-003',
        requesterId: 'u-001',
        requesterName: 'Somchai Staff',
        requestDate: '2023-12-10T08:45:00Z',
        status: 'REJECTED',
        items: [
            { equipmentId: 'e-004', equipmentName: 'Pulse Oximeter', quantity: 10 }
        ],
        reason: 'Emergency department needs',
        approverId: 'u-002',
        rejectionReason: 'Exceeds department quota for this month'
    }
];

export const requisitionService = {
    getMyRequisitions: async (): Promise<Requisition[]> => {
        await new Promise(resolve => setTimeout(resolve, 500));
        return MOCK_REQUISITIONS;
    },

    getAllRequisitions: async (): Promise<Requisition[]> => {
        await new Promise(resolve => setTimeout(resolve, 600));
        return MOCK_REQUISITIONS;
    },

    getById: async (id: string): Promise<Requisition | undefined> => {
        await new Promise(resolve => setTimeout(resolve, 300));
        return MOCK_REQUISITIONS.find(r => r.id === id);
    },

    create: async (requisition: Omit<Requisition, 'id' | 'status' | 'requestDate'>): Promise<Requisition> => {
        await new Promise(resolve => setTimeout(resolve, 800));
        const newReq: Requisition = {
            ...requisition,
            id: `req-${Date.now()}`,
            status: 'PENDING',
            requestDate: new Date().toISOString()
        };
        MOCK_REQUISITIONS.unshift(newReq);
        return newReq;
    },

    updateStatus: async (id: string, status: RequisitionStatus, reason?: string): Promise<void> => {
        await new Promise(resolve => setTimeout(resolve, 600));
        const req = MOCK_REQUISITIONS.find(r => r.id === id);
        if (req) {
            req.status = status;
            if (status === 'REJECTED') req.rejectionReason = reason;
            if (status === 'APPROVED') req.approvalDate = new Date().toISOString();
        }
    }
};
