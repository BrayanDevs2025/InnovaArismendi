import { useState } from "react";

/** Si el archivo no existe, muestra un marcador que indica cuál restaurar. */
export default function FallbackImage({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} aspect-video flex flex-col items-center justify-center gap-2 bg-zinc-900 p-4 text-center`}
      >
        <span className="font-bold text-gray-300">Imagen pendiente: {alt}</span>
        <span className="text-xs text-gray-500 break-all">public{src}</span>
      </div>
    );
  }

  return <img src={src} alt={alt} loading="lazy" className={className} onError={() => setFailed(true)} />;
}
