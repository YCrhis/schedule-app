import { cookies } from "next/headers";
import { verifyToken } from "./jwt";

export async function getCurrentUser() {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;

    if (!token) return null;

    try {
        const payload = await verifyToken(token);

        if (!payload || typeof payload.userId !== "string") {
            return null;
        }

        return {
            userId: payload.userId,
        };
    } catch {
        return null;
    }
}