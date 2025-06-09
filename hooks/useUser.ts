"use client";

import { useState, useEffect } from "react";
import { fetchUser, fetchAdminUser } from "@/lib/actions/user.actions";
import {
  fetchProviderByAuthUser,
  fetchProviderByUser,
} from "@/lib/actions/provider.actions";
import { useAuth } from "@clerk/nextjs";
import { AuthUser, Provider } from "@/lib/constants/types";

const useUser = () => {
  const { userId } = useAuth();
  const [user, setUser] = useState<AuthUser>();
  const [admin, setAdmin] = useState<boolean>(false);
  const [provider, setProvider] = useState<Provider>();
  console.log('userId in useUser', userId);
  useEffect(() => {
    if (!userId) return;
    const getUser = async (userId: string) => {
      const user = await fetchUser(userId);
      console.log('user and id', user, userId);
      if (!user) return;
      setUser(user);
      setAdmin(user.role === "Admin" || user.role === "Super Admin");
    };
    const getProvider = async (userId: string) => {
      const provider = await fetchProviderByAuthUser(userId);
      setProvider(provider);
    };
    getUser(userId);
    getProvider(userId);
  }, [userId]);

  return { user, provider, admin };
};

export default useUser;
