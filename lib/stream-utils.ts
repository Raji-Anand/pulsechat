import { streamClient } from "@/lib/stream-server";

export async function syncUserToStream({
  id,
  name,
  image,
}: {
  id: string;
  name: string;
  image?: string | null;
}) {
  await streamClient.upsertUsers([
    {
      id,
      name,
      image: image ?? "",
    },
  ]);
}