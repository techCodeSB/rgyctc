"use server";

import { cookies } from "next/headers";

export async function logout() {
    const cookieStore = await cookies();

    cookieStore.delete("admin_token");
}

export async function centerLogout() {
    const cookieStore = await cookies();

    cookieStore.delete("center_token");
}