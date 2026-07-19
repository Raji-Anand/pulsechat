"use client"

import * as React from "react"
import { authClient } from "@/lib/auth-client";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { ChannelList, WithComponents } from "stream-chat-react";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "./ui/LoadingSpinner";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, User } from "lucide-react";
import { ChannelFilters, ChannelSort } from "stream-chat";
import { NewChatDialog } from "./ui/NewChatDialog";
import "stream-chat-react/dist/css/index.css";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  if (isPending) {
    return <LoadingSpinner />;
  }
  async function handleSignOut() {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  }

  const filters: ChannelFilters = {
    members: { $in: [session?.user.id as string] },
    type: { $in: ["messaging", "team"] }, // Show both 1-1 chats and group chats
  };
  const options = { presence: true, state: true };
  const sort: ChannelSort = {
  last_message_at: -1,
  };
  const CustomChannelListItemActionButtons = () => null;
  
  return (
    <Sidebar variant="floating" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
          <SidebarMenuButton size="lg" render={<div />}>            
            <div className="flex items-center justify-between w-full">
              <div className="flex flex-col">
                <span className="text-xs text-muted-foreground">Profile</span>
                <span className="text-sm font-semibold">{session?.user.name}</span>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger>
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={session?.user.image ?? ""} />
                    <AvatarFallback>
                      {session?.user.name?.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  className="w-64"
                  align="start"
                  side="right"
                >
                <DropdownMenuGroup>
                <DropdownMenuLabel>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={session?.user.image ?? ""} />
                      <AvatarFallback>
                        {session?.user.name?.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                    <span>{session?.user.name}</span>
                    <span className="text-xs font-normal text-muted-foreground">
                      {session?.user.email}
                    </span>
                    </div>
                  </div>
                </DropdownMenuLabel>

                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Link href="/profile" className="flex items-center gap-2 w-full">
                    <User className="mr-2 h-4 w-4" />
                    Profile
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  onClick={handleSignOut}
                  className="text-red-500"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign Out
                </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            </div>

            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent className="flex h-full flex-col overflow-hidden">
        <SidebarGroup className="flex h-full flex-col overflow-hidden">
          <SidebarMenu className="gap-2">
            <NewChatDialog>
              <Button variant="outline" className="w-full">
                Start New Chat
              </Button>
            </NewChatDialog>
          </SidebarMenu>


            {/**Channels List*/}
            <div className="flex-1 overflow-y-auto">
            <WithComponents overrides={{ ChannelListItemActionButtons: CustomChannelListItemActionButtons }}>
            <ChannelList 
              filters={filters}
              sort={sort}
              options={options}
              EmptyStateIndicator={() => (
                <div className="flex flex-col items-center justify-center h-full py-12 px-4">
                <div className="text-6xl mb-6 opacity-20">💬</div>
                <h2 className="text-xl font-medium text-foreground mb-2">
                Ready to chat?
                </h2>
                <p className="text-sm text-muted-foreground text-center leading-relaxed max-w-50">
                Your conversations will appear here once you start chatting with others.
                </p>
                </div>
              )}
            />
            </WithComponents>
            </div>

        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
