"use client";

import { useEffect, useState } from "react";

import { PageBackground } from "@/components/PageBackground";
import { supabase } from "@/utils/supabase.utils";
import { ListPageLayout } from "../list-layout";

/**
 * /enemies
 * Shows all sorcerers with is_friend = false, newest first.
 */
export default function EnemiesPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEnemies = async () => {
      const { data } = await supabase
        .from("users")
        .select("*")
        .eq("is_friend", false)
        .order("created_at", { ascending: false });

      setUsers(data ?? []);
      setLoading(false);
    };

    fetchEnemies();
  }, []);

  return (
    <>
      <PageBackground />
      <ListPageLayout type="enemies" users={users} loading={loading} />
    </>
  );
}