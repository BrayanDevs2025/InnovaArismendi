import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { checkIsAdmin } from "../services/auth";
import { AuthContext } from "./auth-context";

export default function AuthProvider({ children }) {
  // undefined = todavía no se sabe
  const [user, setUser] = useState(supabase ? undefined : null);
  const [admin, setAdmin] = useState({ userId: null, value: false, error: null });

  useEffect(() => {
    if (!supabase) return undefined;
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const userId = user?.id ?? null;

  useEffect(() => {
    if (!userId) return undefined;
    let active = true;
    checkIsAdmin()
      .then((value) => active && setAdmin({ userId, value, error: null }))
      .catch((error) => active && setAdmin({ userId, value: false, error }));
    return () => {
      active = false;
    };
  }, [userId]);

  const loading = user === undefined || (userId !== null && admin.userId !== userId);
  const value = {
    user: user ?? null,
    loading,
    isAdmin: !loading && userId !== null && admin.value,
    error: userId ? admin.error : null,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
