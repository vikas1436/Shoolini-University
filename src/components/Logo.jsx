
import { Building2 } from "lucide-react";

// Automatically load all assets
const assets = import.meta.glob(
  "../assets/*",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

function findLogo(type) {
  const files = Object.entries(assets);

  const keywords = {
    shoolini: ["shoolini"],
    elogisol: ["elogisol"],
    suyo: ["suyo"],
  };

  const matched = files.find(([path]) => {
    const filename = path
      .split("/")
      .pop()
      .toLowerCase()
      .replace(/\.(png|jpg|jpeg|webp|svg)$/i, "")
      .replace(/[-_\s]/g, "");

    if (type === "elogisol" && filename.includes("suyo")) {
      return false;
    }

    return keywords[type]?.some((keyword) =>
      filename.includes(keyword)
    );
  });

  return matched ? matched[1] : null;
}

export default function Logo({
  type,
  alt,
  className = "",
}) {
  const logo = findLogo(type);

  if (!logo) {
    return (
      <div className={`flex items-center gap-2 font-bold text-slate-700 ${className}`}>
        <Building2 size={23} />
        <span className="text-sm">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={logo}
      alt={alt}
      className={`object-contain ${className}`}
    />
  );
}
