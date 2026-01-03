import React from "react";

export type Locale = "es" | "en";

export interface LanguageToggleProps {
  value: Locale;
  onChange: (locale: Locale) => void;
}

export default function LanguageToggle({
  value,
  onChange,
}: LanguageToggleProps) {
  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    locale: Locale
  ) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onChange(locale);
    }
  };

  // Base común para ambos botones
  const base =
    "select-none rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-wider transition " +
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400/40";

  // Estado activo (idioma seleccionado)
  const active =
    "text-[rgb(var(--accent))] shadow-[inset_0_-2px_0_rgba(var(--accent),1)]";

  // Estado inactivo
  const inactive = "text-zinc-300/80 hover:text-zinc-100";

  return (
    <div
      role="group"
      aria-label="Language selector"
      className="
        inline-flex w-fit items-center gap-1.5
        rounded-full border border-zinc-700/50
        bg-zinc-950/40 p-1 backdrop-blur
        pointer-events-auto
      "
    >
      <button
        type="button"
        aria-pressed={value === "es"}
        onClick={() => onChange("es")}
        onKeyDown={(e) => handleKeyDown(e, "es")}
        className={`${base} ${value === "es" ? active : inactive}`}
      >
        ES
      </button>

      <button
        type="button"
        aria-pressed={value === "en"}
        onClick={() => onChange("en")}
        onKeyDown={(e) => handleKeyDown(e, "en")}
        className={`${base} ${value === "en" ? active : inactive}`}
      >
        EN
      </button>
    </div>
  );
}
