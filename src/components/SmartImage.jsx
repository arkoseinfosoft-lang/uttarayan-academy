import { useState } from "react";

export default function SmartImage({ src, alt = "", className = "", ...rest }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    const initial = alt?.trim()?.[0]?.toUpperCase() || "U";
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-ivory via-brass-light/40 to-oxblood/20 ${className}`}
      >
        <span className="font-display text-4xl text-brass-dark/70">{initial}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}
