import { useEffect, useRef } from "react";

export default function Lightbox({ photos, index, title, onChange, onClose }) {
  const closeRef = useRef(null);
  const touchX = useRef(null);
  const photo = photos[index];
  const move = (step) => onChange((index + step + photos.length) % photos.length);

  useEffect(() => {
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onChange((index + 1) % photos.length);
      if (event.key === "ArrowLeft") onChange((index - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, photos.length, onChange, onClose]);

  const arrow = "absolute top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/70 hover:bg-orange-500 text-2xl";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Galería de ${title}`}
      className="fixed inset-0 z-[60] bg-black/95 flex flex-col"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const delta = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(delta) > 50) move(delta < 0 ? 1 : -1);
      }}
    >
      <div className="flex justify-between items-center p-4">
        <span className="text-gray-400 text-sm">
          {index + 1} / {photos.length}
        </span>
        <button ref={closeRef} type="button" onClick={onClose} className="px-4 py-2 rounded-xl border border-orange-500/40 hover:bg-orange-500">
          Cerrar ✕
        </button>
      </div>
      <div className="relative flex-1 min-h-0">
        <img src={photo.url} alt={photo.alt_text || `${title}, fotografía ${index + 1}`} className="w-full h-full object-contain" />
        {photos.length > 1 && (
          <>
            <button type="button" aria-label="Fotografía anterior" onClick={() => move(-1)} className={`${arrow} left-3`}>‹</button>
            <button type="button" aria-label="Fotografía siguiente" onClick={() => move(1)} className={`${arrow} right-3`}>›</button>
          </>
        )}
      </div>
      <p className="min-h-14 p-4 text-center text-gray-300">{photo.alt_text}</p>
    </div>
  );
}
