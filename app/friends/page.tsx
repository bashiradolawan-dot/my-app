"use client";

import { useEffect, useState } from "react";

import { PageBackground } from "@/components/PageBackground";
import { supabase } from "@/utils/supabase.utils";
import { ListPageLayout } from "../list-layout";

/**
 * /friends
 * Shows all sorcerers with is_friend = true, newest first.
 */
export default function FriendsPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFriends = async () => {
      const { data } = await supabase
        .from("users")
        .select("*")
        .eq("is_friend", true)
        .order("created_at", { ascending: false });

      setUsers(data ?? []);
      setLoading(false);
    };

    fetchFriends();
  }, []);

  return (
    <>
      <PageBackground />
      <ListPageLayout
       type="friends" users={users} loading={loading} />
    </>
  );
}