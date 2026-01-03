export interface ButtonProps {
  variant?: "primary" | "secondary" | "ghost";
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
}

export default function Button({
  variant = "ghost",
  type = "button",
  onClick,
  children,
  className = "",
  disabled = false,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-lg px-5 py-2.5 font-medium transition-colors " +
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--accent))]/40";

  const variantClasses =
    variant === "primary"
      ? "bg-[rgb(var(--accent))] text-black hover:opacity-95"
      : variant === "secondary"
      ? "border border-zinc-700/60 bg-transparent text-zinc-100 hover:bg-zinc-900/60"
      : // ghost (neutro por defecto, se “marca” al hover/focus)
        "border border-zinc-700/60 bg-transparent text-zinc-100 " +
        "hover:border-[rgb(var(--accent))]/60 hover:bg-[rgb(var(--accent))]/10 hover:text-white";

  const disabledClasses = disabled
    ? "opacity-50 cursor-not-allowed pointer-events-none"
    : "cursor-pointer";

  const classes =
    `${base} ${variantClasses} ${disabledClasses} ${className}`.trim();

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
