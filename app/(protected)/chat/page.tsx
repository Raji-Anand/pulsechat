"use client";

import { Button } from "@/components/ui/button";
import { useSidebar } from "@/components/ui/sidebar"; 
import { authClient } from "@/lib/auth-client";
import { LogOutIcon, VideoIcon } from "lucide-react";
import { useRouter } from "next/navigation"; 
import { Channel, ChannelHeader, MessageComposer, MessageList, Thread, useChatContext, Window } from "stream-chat-react";


function Chat() {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();
  const {channel, setActiveChannel} = useChatContext ();
  const { setOpen } = useSidebar();
  const handleCall = () => {
    if (!channel) return;
    router. push(`/chat/video-call/${channel.id}`);
    setOpen (false);
  };
  const handleLeaveChat = async () => {
    if (!channel || !session?.user.id) {
      console. log ("No active channel or user"); return;
    }
    const confirm = window.confirm("Are you sure you want to leave the chat?"); 
    if (!confirm) return;

    try {
      await channel.removeMembers([session.user.id])
      setActiveChannel(undefined);
      router.push("/chat");
    } catch (error) {
      console. error("Error leaving chat:", error);
    }
  };

return (
  <div className="flex flex-col w-full flex-1">
    {
      channel ? (
        <Channel>
          <Window>
            <div className="flex flex-col w-full flex-1">
              {channel.data?.member_count === 1 ?(
                <ChannelHeader title="Eeveryone else has left this chat" />
              ) : (
                <ChannelHeader />
              )}
              <div className="flex items-center gap-2">
                <Button variant="outline" onClick={handleCall}>
                  <VideoIcon className="w-4 h-4" />
                  Video Call
                </Button>
                <Button variant="outline" 
                onClick={handleLeaveChat} 
                className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950"
                > 
                  <LogOutIcon className="w-4 h-4" />
                    Leave Chat
                </Button>
              </div>
              <MessageList />
              <div className="sticky bottom-0 w-full">
                <MessageComposer />
              </div>
            </div>
            <Thread />
          </Window>
        </Channel>
      ) : (
        <div className="flex flex-col items-center justify-center h-full"> 
          <h2 className="text-2xl font-semibold text-muted-foreground mb-4">
            No chat selected
          </h2>
          <p className="text-muted-foreground">
            Select a chat from the sidebar or start a new conversation
          </p>
        </div>
      )
    }
  </div>
)
}

export default Chat;