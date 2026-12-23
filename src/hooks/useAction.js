import { useState } from "react";
import { toMessage } from "../services/errors";
import { useFeedback } from "./useFeedback";

/** Ejecuta una operación mostrando confirmación o error; bloquea dobles clics. */
export function useAction(after) {
  const { notify } = useFeedback();
  const [busy, setBusy] = useState(false);

  async function run(action, success) {
    setBusy(true);
    try {
      const result = await action();
      // removeFiles() avisa si no pudo borrar algún archivo de Storage.
      if (result?.failed) notify("Hecho, pero quedaron archivos sin borrar. Límpialos en Fotografías.", "error");
      else if (success) notify(success);
    } catch (error) {
      notify(toMessage(error), "error");
    } finally {
      await after?.();
      setBusy(false);
    }
  }

  return { run, busy };
}
