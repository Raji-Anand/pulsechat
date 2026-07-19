"use client";
import { useCreateNewChat } from "@/hooks/useCreateNewChat";
import { authClient } from "@/lib/auth-client";
import { User } from "@prisma/client";
import { useEffect, useState } from "react";
import { useChatContext } from "stream-chat-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import UserSearch from "./UserSearch";
import { XIcon } from "lucide-react";
import { Input } from "./input";
import { Button } from "./button";
import React from "react";


export function NewChatDialog({ children }: { children: React. ReactNode }) {
    const[open, setOpen] = useState(false);
    const[groupName, setGroupName] = useState("");
    const [users, setUsers] = useState<User[]>([]);
    const[selectedUsers, setSelectedUsers] = useState<User[]>([]);
    useEffect(() => {
        async function loadUsers() {
            const res = await fetch("/api/users");
            const data = await res.json();
            setUsers(data);
        }
        loadUsers();
        }, []);
    const { data: session, isPending } = authClient.useSession();
    //const { user } = session?.user
    const createNewChat = useCreateNewChat();
    const { setActiveChannel } = useChatContext();

    const handleSelectUser = (user: User) => {
    if (!selectedUsers.find((u) => u.id === user.id)) {
        setSelectedUsers((prev) => [...prev, user]);
        }
    };

    const removeuser = (userId: string) => {
        setSelectedUsers( (prev) => prev.filter((user) => user.id !== userId));
    };

    const handleOpenChange = (newOpen: boolean) => {
        setOpen(newOpen);
    if (!newOpen) {
        setSelectedUsers([]);
        setGroupName ("'");
        }
    };
    const handleCreateChat = async () => {
        const totalMembers= selectedUsers.length + 1;
        const isGroupChat = totalMembers > 2;
        const channel = await createNewChat ({
            members: [
                session?.user.id as string,
                ...selectedUsers.map((user) => user.id),
            ],
                createdBy: session?.user.id as string,
                groupName: isGroupChat ? groupName.trim() || undefined : undefined,
        });
        setActiveChannel(channel);

        setGroupName("");
        setSelectedUsers([]);
        setOpen(false);
    };
    

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger
                render={
                React.isValidElement(children)
                    ? children
                    : <button>{children}</button>
                }
            />
            <DialogContent className="sm:max-w-125 max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                    <div className="text-center">
                    <DialogTitle>Start a New Chat</DialogTitle>
                    <DialogDescription>
                        Search for users to start a conversation with
                    </DialogDescription>
                    </div>
                </DialogHeader>

                <div className="space-y-4">
                    <UserSearch onSelectUser={handleSelectUser} className="w-full" />

                    {selectedUsers.length>0 && (
                        <div className="space-y-3">
                            <h4 className="text-sm font-medium text-foreground">
                                Selected Users ({selectedUsers. length})
                            </h4>
                            <div className="space-y-2 max-h-50 overflow-y-auto">
                                {selectedUsers. map((user) => (
                            <div
                                key={user.id}
                                className="flex items-center justify-between p-z bg-muted/50 border border-border rounded-lg"
                            > 
                                <div className="flex items-center space-x-2">
                                <Avatar className="h-10 w-10">
                                    <AvatarImage src={user.image ?? ""} />
                                    <AvatarFallback>
                                    {user.name?.charAt(0).toUpperCase()}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm font-medium text-foreground truncate">
                                        {user. name}
                                    </p>
                                    <p className="text-xs text-muted-foreground truncate">
                                    {user. email}
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => removeuser(user.id)}
                                className="text-muted-foreground hover:text-destructive transition-colors p-1"
                            >
                                <XIcon className="h-4 w-4" />
                            </button>
                            </div>
                            ))}
                        </div>
                        {selectedUsers. length > 1 && ( 
                            <div className="space-y-2">
                                <label
                                htmlFor="groupName"
                                className="text-sm font-medium text-foreground"
                                > 
                                    Group Name (Optional)
                                </label>
                                <Input
                                id="groupName" 
                                type="text"
                                placeholder="Enter a name for your group chat..." 
                                value={groupName}
                                onChange={ (e) => setGroupName(e.target.value)}
                                className="w-full"
                                />
                                <p className="text-xs text-muted-foreground">
                                    Leave empty to use default name: &quot; Group chat ( 
                                        {selectedUsers.length + 1} members) &quot;
                                    </p>
                            </div>
                        )}
                    </div>
                    )}
                </div>
                <DialogFooter>
                    <Button
                        variant="outline"
                        onClick={() => setOpen (false) }
                        > 
                            Cancel 
                        </Button>
                    <Button
                        disabled={selectedUsers. length === 0} 
                        onClick={handleCreateChat}
                        >
                        {selectedUsers. length > 1
                            ? `Create Group Chat (${selectedUsers. length + 1} members)` 
                            : selectedUsers.length === 1
                                ? "Start Chat"
                                : "Create Chat"}
                        </Button>
                    </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
