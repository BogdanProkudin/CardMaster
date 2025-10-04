"use server";
import { cookies } from "next/headers";

export const getRoomData = async (id: string) => {
  try {
    const cookieStore = await cookies();
    const cookieHeader = cookieStore.toString();

    const res = await fetch(`http://localhost:4000/api/v1/rooms/room/${id}`, {
      method: "GET",
      headers: {
        cookie: cookieHeader,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      console.log(res, "ERROR RESPONSE");
      throw new Error("Failed to fetch room");
    }

    return res.json();
  } catch (err) {
    console.error("error", err);
    return null;
  }
};
