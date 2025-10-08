import { getServerSession } from "next-auth/next";
import { authOptions } from "./auth";
import { redirect } from "next/navigation";

export async function requireAuth() {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/login");
  }
  return session;
}

export async function requireAdmin() {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/login");
  }
  if (session.user.role !== "ADMIN") {
    throw new Error("Unauthorized: Admin access required");
  }
  return session;
}

export function isAdmin(role?: string) {
  return role === "ADMIN";
}

export function canManageCars(role?: string) {
  return isAdmin(role);
}

export function canManageLeads(role?: string) {
  return isAdmin(role);
}

export function canManageUsers(role?: string) {
  return isAdmin(role);
}
