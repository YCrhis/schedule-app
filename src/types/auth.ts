import { UserRoleI } from "./user";

export interface AuthRegisterI {
    name: string;
    email: string;
    password: string;
    role: UserRoleI;
}

export interface AuthLogin{
    email: string;
    password: string;
}