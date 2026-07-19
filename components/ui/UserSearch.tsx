'use client'

import { useUserSearch } from "@/hooks/useUserSearch";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { User } from "@prisma/client";
import { Mail, Search, UserIcon, X } from "lucide-react";
import { InLineSpinner } from "./LoadingSpinner";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";


function UserSearch({
    onSelectUser,
    placeholder = "Search users by name or email...",
    className,
} : {
    onSelectUser: (user: User) => void;
    placeholder?: string; 
    className?: string;
}) {
    const { searchTerm, setSearchTerm, searchResults, isLoading } = 
    useUserSearch();
    const { data: session, isPending } = authClient.useSession();

    const filteredResults = searchResults.filter(
        (searchUser) => searchUser.id !== session?.user.id
    );

    const handleSelectUser = (user: (typeof searchResults)[0]) => {
        onSelectUser?. (user);
        setSearchTerm(""); 
    };

    const clearSearch = () => {
        setSearchTerm("");
    };




    return (
        <div className={cn("w-full max-w-2xl mx-auto", className)}>
            {/**Search Input */}
            <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input 
                    type="text"
                    placeholder={placeholder} 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)} 
                    className="pl-10 pr-10 h-12 text-base w-full"
                />
                {searchTerm && (
                    <button
                        onClick={clearSearch}
                        className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground 
                        hover:text-foreground transition-colors"
                    > <X className="h-4 w-4" />
                    </button>
                    )}
            </div>

            {/* Search Results */} 
            {searchTerm.trim() && (
                <div className="mt-2 bg-card border border-border rounded-lg shadow-lg 
                max-h-96 overflow-y-auto">
                {isLoading ? ( 
                    <div className="p-4 text-center text-muted-foreground"> 
                        <div className="flex items-center justify-center space-x—2">
                            <InLineSpinner size="sm" /> 
                            <span>Searching...</span>
                        </div>
                    </div>
                    ) : filteredResults. length === 0? (
                        <div className="p-4 text-center text-muted-foreground">
                            <UserIcon className="h-8 w-8 mx-auto mb-2 opacity-50" /> 
                            <p>No users found matching &quot;{searchTerm}&quot; </p> 
                        </div>
                    ) : (
                        <div className="py-2">
                            {filteredResults.map((user) => (
                                <button
                                    key={user.id}
                                    onClick={() => handleSelectUser(user)}
                                    className={cn(
                                    "w-full px-4 py-3 text-left hover:bg-accent transition-colors",
                                    "border-b border-border last:border-b-0",
                                    "focus:outline-none focus:bg-accent"
                                    )}
                                    >
                                    <div className="flex items-center space-x-3">
                                        {/* User Avatar */}
                                        <div className=" relative">
                                            <Avatar className="h-10 w-10">
                                                <AvatarImage src={user.image ?? ""} />
                                                <AvatarFallback>
                                                {user.name?.charAt(0).toUpperCase()}
                                                </AvatarFallback>
                                            </Avatar>
                                        </div>
                                        {/* User Info */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center space-x-2">
                                                <p className="font-medium text-foreground truncate">
                                                    {user.name}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-1 mt-1">
                                            <Mail className="h-3 w-3 text-muted-foreground" /> 
                                            <p className="text-sm text-muted-foreground truncate">
                                                {user.email}
                                            </p> 
                                        </div>
                                    </div>

                                    {/* Selection Indicator */} 
                                    <div className="shrink-0">
                                    <div className="h-2 w-2 rounded-full bg-primary opacity-0 
                                    group-hover:opacity-100 transition-opacity"></div>
                                    </div>
                                </button>
                            ))}
                        </div>
                )}
                </div>
            )}
        </div>
    );
}

export default UserSearch