export interface UserI{
    name: string;
    email: string;
    isActive: boolean;
    _id: string;
}

export interface UserRoleI{
    role: "administrator" | "normal"
}