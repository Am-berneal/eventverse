import { useState } from "react";

// Photo if available, otherwise initials on a brand gradient
export default function Avatar({ src, name = "", size = 36, className = "" }) {
  const [failed, setFailed] = useState(false);
  const initials = name.split(" ").filter(Boolean).slice(0, 2).map((n) => n[0]).join("").toUpperCase() || "?";
  return (
    <span
      className={`grid shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br from-brand to-hot font-bold ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.38 }}
    >
      {src && !failed ? <img src={src} alt="" onError={() => setFailed(true)} className="h-full w-full object-cover" /> : initials}
    </span>
  );
}
