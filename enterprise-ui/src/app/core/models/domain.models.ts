export interface Customer { id?: number; tenantId?: string; firstName: string; lastName: string; email: string; phone: string; status: string; createdAt?: string; updatedAt?: string; }
export interface Order { id?: number; tenantId?: string; customerId: number; totalAmount?: number; amount?: number; status?: string; idempotencyKey?: string; createdAt?: string; }
export interface LoginResponse { accessToken: string; tokenType: string; }
export interface ServiceStatus { service: string; route: string; status: 'UP' | 'DOWN' | 'UNKNOWN'; message?: string; lastChecked?: Date; raw?: any; }
