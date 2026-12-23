import { useCallback, useEffect, useState } from "react";
import { toMessage } from "../services/errors";

/** Carga datos y expone estados de carga/error. `key` cambia => vuelve a cargar. */
export function useAsync(loader, key = "") {
  const [version, setVersion] = useState(0);
  const requestKey = `${key}#${version}`;
  const [result, setResult] = useState({ requestKey: null, key: null, data: null, error: null });

  useEffect(() => {
    let active = true;
    Promise.resolve()
      .then(loader)
      .then((data) => active && setResult({ requestKey, key, data, error: null }))
      .catch((error) => active && setResult({ requestKey, key, data: null, error: toMessage(error) }));
    return () => {
      active = false;
    };
    // `loader` se vuelve a ejecutar solo cuando cambia la clave.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestKey]);

  const reload = useCallback(() => setVersion((v) => v + 1), []);
  const fresh = result.requestKey === requestKey;
  return {
    data: result.key === key ? result.data : null,
    error: fresh ? result.error : null,
    loading: !fresh,
    reload,
  };
}
