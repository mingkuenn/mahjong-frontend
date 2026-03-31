// providers/UserProvider.tsx
"use client";

import React, { createContext, useContext } from "react";

interface User {
  id: string;
  name: string;
  image: string; // URL to the profile picture
  role: "admin" | "editor" | "viewer";
}

const UserContext = createContext<User | null>(null);

export const UserProvider = ({
  user,
  children,
}: {
  user: User;
  children: React.ReactNode;
}) => {
  return <UserContext.Provider value={user}>{children}</UserContext.Provider>;
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined)
    throw new Error("useUser must be used within UserProvider");
  return context;
};
