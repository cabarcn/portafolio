export interface ProfileCardProps {
  /**
   * Título pequeño del bloque (ej: "Sobre mí", "Perfil", "About").
   * Opcional para permitir reutilización futura.
   */
  label?: string;

  /**
   * Texto principal del bloque.
   */
  body: string;

  /**
   * Variante visual del card.
   * - default: uso general
   * - subtle: más liviano (para secciones intermedias)
   */
  variant?: "default" | "subtle";
}

export default function ProfileCard({
  label,
  body,
  variant = "default",
}: ProfileCardProps) {
  const base = "rounded-2xl border backdrop-blur transition-colors";

  const variants = {
    default: "border-zinc-700/50 bg-zinc-900/40 p-6",
    subtle: "border-zinc-800/40 bg-zinc-950/30 p-5",
  };

  return (
    <article className={`${base} ${variants[variant]}`}>
      {/* Label opcional */}
      {label && (
        <p className="text-xs uppercase tracking-wide text-zinc-400">{label}</p>
      )}

      {/* Body */}
      <p className="mt-3 text-sm leading-relaxed text-zinc-300">{body}</p>
    </article>
  );
}
