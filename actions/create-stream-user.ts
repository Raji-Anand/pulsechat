import { streamClient } from "@/lib/stream-server";

type StreamUser = {
  id: string;
  name: string;
  image?: string | null;
};

export async function createStreamUser(user: StreamUser) {
  await streamClient.upsertUsers([
    {
      id: user.id,
      name: user.name,
      image: user.image ?? "",
    },
  ]);
}