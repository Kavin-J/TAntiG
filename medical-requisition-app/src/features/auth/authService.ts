import type { User, LoginResponse } from './types';

// Mock users for testing
const MOCK_USERS: Record<string, User> = {
    staff: {
        id: 'u-001',
        username: 'staff',
        fullName: 'Somchai Staff',
        role: 'STAFF',
        avatarUrl: 'https://ui-avatars.com/api/?name=Somchai+Staff&background=0ea5e9&color=fff',
    },
    approver: {
        id: 'u-002',
        username: 'approver',
        fullName: 'Apichart Approver',
        role: 'APPROVER',
        avatarUrl: 'https://ui-avatars.com/api/?name=Apichart+Approver&background=10b981&color=fff',
    },
    admin: {
        id: 'u-003',
        username: 'admin',
        fullName: 'Admin System',
        role: 'ADMIN',
        avatarUrl: 'https://ui-avatars.com/api/?name=Admin+System&background=f59e0b&color=fff',
    },
};

export const authService = {
    login: async (username: string): Promise<LoginResponse> => {
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 800));

        const lowerUser = username.toLowerCase();
        const user = MOCK_USERS[lowerUser];

        // Simple mock logic: if username exists in mock list, login success
        // In real app, we would check password
        if (user) {
            // Mock token
            return {
                user,
                token: `mock-jwt-${user.role}-${Date.now()}`,
            };
        }

        throw new Error('Invalid credentials');
    },

    logout: async (): Promise<void> => {
        await new Promise((resolve) => setTimeout(resolve, 400));
    },

    getUserFromToken: async (): Promise<User | null> => {
        // Simulate checking local storage or validating token
        // For now, we just rely on state, but this could be useful on refresh
        return null;
    },

    getAllUsers: async (): Promise<User[]> => {
        await new Promise(resolve => setTimeout(resolve, 500));
        return Object.values(MOCK_USERS);
    }
};
