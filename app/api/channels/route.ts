import { NextRequest, NextResponse } from "next/server";
import { streamClient } from "@/lib/stream-server";

export async function POST(req: NextRequest) {
  const {
    members,
    createdBy,
    groupName,
  }: {
    members: string[];
    createdBy: string;
    groupName?: string;
  } = await req.json();

  const isGroupChat = members.length > 2;

  // Check for existing DM
  if (!isGroupChat) {
    const existingChannels = await streamClient.queryChannels(
      {
        type: "messaging",
        members: { $eq: members },
      },
      {
        created_at: -1,
      },
      {
        limit: 1,
      }
    );

    if (existingChannels.length > 0) {
      const channel = existingChannels[0];

      const channelMembers = Object.keys(channel.state.members);

      if (
        channelMembers.length === 2 &&
        members.length === 2 &&
        members.every((member) => channelMembers.includes(member))
      ) {
        return NextResponse.json({
          channelId: channel.id,
        });
      }
    }
  }

  const channel = streamClient.channel(
    isGroupChat ? "team" : "messaging",
    crypto.randomUUID(),
    {
      members,
      created_by_id: createdBy,
      ...(isGroupChat && {
        name: groupName || `Group Chat`,
      }),
    }
  );

  await channel.create();

  return NextResponse.json({
    channelId: channel.id,
  });
}