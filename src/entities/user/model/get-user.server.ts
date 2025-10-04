"use server";
import { headers } from "next/headers";

import { User } from "./types";

export const getUserFromMiddlewareHeader = async (): Promise<User | null> => {
  const header = await headers();

  const raw = header.get("x-auth-user");

  if (!raw) return null;

  try {
    const parsed = JSON.parse(decodeURIComponent(raw));

    if (parsed && parsed.email) {
      return {
        id: String(parsed.id),
        email: String(parsed.email),
        name: String(parsed.name),
        balance: Number(parsed.balance),
        roles: Array.isArray(parsed.roles) ? parsed.roles : [],
      } as User;
    }
  } catch (err) {
    console.log("error while getting user data from headers", err);
  }
  return null;
};
