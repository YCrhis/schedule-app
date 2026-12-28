export interface RegisterService {
    name: string;
    description?: string;
    isActive: boolean;
}

export interface ServiceI {
    _id: string;
    name: string;
    description?: string;
    isActive: boolean;
}