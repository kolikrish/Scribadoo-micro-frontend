"use client";

import { createContext, useContext, type ReactNode } from "react";

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
}

export interface LocalUser {
  id: string;
  email: string;
}

export interface LocalSession {
  user: LocalUser;
  profile: UserProfile;
}

interface UserContextType {
  user: LocalUser;
  profile: UserProfile;
  isLoading: boolean;
}

export const SESSION_KEY = "scribadoo_session";
export const FIXED_USER_ID = "scribadoo-local-user";

const DEFAULT_SESSION: LocalSession = {
  user: { id: FIXED_USER_ID, email: "teacher@scribadoo.local" },
  profile: {
    id: FIXED_USER_ID,
    fullName: "Teacher",
    email: "teacher@scribadoo.local",
  },
};

const UserContext = createContext<UserContextType | null>(null);

export function getLocalSession(): LocalSession {
  if (typeof window === "undefined") return DEFAULT_SESSION;
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return DEFAULT_SESSION;
    const parsed = JSON.parse(raw) as LocalSession;
    if (!parsed?.user?.id) return DEFAULT_SESSION;
    return parsed;
  } catch {
    return DEFAULT_SESSION;
  }
}

export function UserProvider({ children }: { children: ReactNode }) {
  return (
    <UserContext.Provider
      value={{
        user: DEFAULT_SESSION.user,
        profile: DEFAULT_SESSION.profile,
        isLoading: false,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}
