"use client";

import { useEffect, useState } from "react";
import { Chat } from "stream-chat-react";
import { StreamChat } from "stream-chat";
import { LoadingSpinner } from "../ui/LoadingSpinner";

type StreamUser = {
  id: string;
  name: string;
  image?: string | null;
};

export default function StreamProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [client, setClient] = useState<StreamChat | null>(null);

  useEffect(() => {
    let isMounted = true;
    let streamClient: StreamChat;

    async function connectUser() {
      try {
        const response = await fetch("/api/stream-token");

        if (!response.ok) {
          throw new Error("Failed to fetch Stream token.");
        }

        const {
          token,
          user,
        }: {
          token: string;
          user: StreamUser;
        } = await response.json();

        streamClient = StreamChat.getInstance(
          process.env.NEXT_PUBLIC_STREAM_API_KEY!
        );

        await streamClient.connectUser(
          {
            id: user.id,
            name: user.name,
            image: user.image ?? undefined,
          },
          token
        );

        if (isMounted) {
          setClient(streamClient);
        }
      } catch (error) {
        console.error("Failed to connect to Stream:", error);
      }
    }

    connectUser();

    return () => {
      isMounted = false;

      if (streamClient) {
        streamClient.disconnectUser();
      }
    };
  }, []);

  if (!client) {
    return <LoadingSpinner></LoadingSpinner>;
  }

  return <Chat client={client}>{children}</Chat>;
}