"use client";

import { useEffect, useState } from "react";
import { User } from "@prisma/client";
import { useDebounce } from "./useDebounce";

export function useUserSearch() {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  useEffect(() => {
    async function searchUsers() {
      setIsLoading(true);

      const res = await fetch(
        `/api/users?search=${encodeURIComponent(debouncedSearchTerm)}`
      );

      const data = await res.json();

      setSearchResults(data);
      setIsLoading(false);
    }

    searchUsers();
  }, [debouncedSearchTerm]);

  return {
    searchTerm,
    setSearchTerm,
    searchResults,
    isLoading,
  };
}