"use server";

import { streamClient } from "@/lib/stream-server";

export async function createToken(userId: string) {
  if (!userId) {
    throw new Error("User ID is required");
  }

  return streamClient.createToken(userId);
}