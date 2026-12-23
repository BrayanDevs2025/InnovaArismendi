import { useCallback, useEffect, useState } from "react";
import { FALLBACK_WHATSAPP } from "../config/env";
import { isSupabaseConfigured } from "../lib/supabase";
import { getSettings } from "../services/settings";
import { SettingsContext } from "./settings-context";

export default function SettingsProvider({ children }) {
  const [state, setState] = useState({ data: null, loading: isSupabaseConfigured });

  const reload = useCallback(
    () =>
      getSettings()
        .then((data) => setState({ data, loading: false }))
        // Si falla, la web sigue funcionando con los valores de respaldo.
        .catch(() => setState({ data: null, loading: false })),
    [],
  );

  useEffect(() => {
    if (isSupabaseConfigured) reload();
  }, [reload]);

  const value = {
    settings: state.data,
    loading: state.loading,
    whatsapp: state.data?.whatsapp_number || FALLBACK_WHATSAPP,
    reload,
  };

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}
