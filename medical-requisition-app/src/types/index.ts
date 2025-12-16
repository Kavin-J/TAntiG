export type EquipmentStatus = 'AVAILABLE' | 'OUT_OF_STOCK' | 'LOW_STOCK';

export interface Equipment {
    id: string;
    name: string;
    category: string;
    description: string;
    imageUrl: string;
    stock: number;
    unit: string;
    status: EquipmentStatus;
}

export type RequisitionStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface RequisitionItem {
    equipmentId: string;
    equipmentName: string;
    quantity: number;
}

export interface Requisition {
    id: string;
    requesterId: string;
    requesterName: string;
    requestDate: string;
    status: RequisitionStatus;
    items: RequisitionItem[];
    reason?: string;
    approverId?: string;
    approvalDate?: string;
    rejectionReason?: string;
}
