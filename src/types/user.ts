export interface UserI{
    name: string;
    email: string;
    isActive: boolean;
    _id: string;
}

export enum UserRoleI{
    administrator = "administrator",
    normal = "normal"
}

export enum UserStatusI{
    ative =  "active",
    inactive = "inactiwve"
}