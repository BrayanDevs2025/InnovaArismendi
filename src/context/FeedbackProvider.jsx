import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FeedbackContext } from "./feedback-context";

function ConfirmDialog({ title, body, confirmLabel = "Confirmar", onAnswer }) {
  const cancelRef = useRef(null);
  useEffect(() => {
    cancelRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onAnswer(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onAnswer]);

  return (
    <div className="fixed inset-0 z-[70] bg-black/80 flex items-center justify-center p-4">
      <div role="alertdialog" aria-modal="true" aria-labelledby="confirm-title" className="w-full max-w-md bg-zinc-900 border border-orange-500/30 rounded-3xl p-6">
        <h2 id="confirm-title" className="text-xl font-bold">{title}</h2>
        {body && <p className="mt-3 text-gray-400">{body}</p>}
        <div className="mt-6 flex justify-end flex-wrap gap-3">
          <button ref={cancelRef} type="button" onClick={() => onAnswer(false)} className="px-5 py-3 rounded-xl border border-white/20">Cancelar</button>
          <button type="button" onClick={() => onAnswer(true)} className="px-5 py-3 rounded-xl font-bold bg-orange-500 hover:bg-orange-600">{confirmLabel}</button>
        </div>
      </div>
    </div>
  );
}

export default function FeedbackProvider({ children }) {
  const [toast, setToast] = useState(null);
  const [question, setQuestion] = useState(null);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), toast.type === "error" ? 8000 : 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const notify = useCallback((message, type = "success") => setToast({ message, type }), []);
  const confirm = useCallback((options) => new Promise((resolve) => setQuestion({ ...options, resolve })), []);
  const answer = useCallback(
    (value) => {
      question?.resolve(value);
      setQuestion(null);
    },
    [question],
  );
  const value = useMemo(() => ({ notify, confirm }), [notify, confirm]);

  return (
    <FeedbackContext.Provider value={value}>
      {children}
      {question && <ConfirmDialog {...question} onAnswer={answer} />}
      <div aria-live="polite" className="fixed bottom-4 inset-x-4 z-[80] flex justify-center pointer-events-none">
        {toast && (
          <p className={`pointer-events-auto max-w-md rounded-xl px-5 py-3 font-semibold shadow-2xl ${toast.type === "error" ? "bg-red-700" : "bg-emerald-700"}`}>
            {toast.message}
          </p>
        )}
      </div>
    </FeedbackContext.Provider>
  );
}
