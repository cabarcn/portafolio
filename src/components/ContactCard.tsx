import { useMemo, useState } from "react";
import type { Locale } from "../content/i18n";

type Props = {
  locale: Locale;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  cvUrl: string; // ruta pública al PDF (ej: "/cv/Cristopher-Abarca-CV.pdf")
  locationLabel?: string;
  availabilityLabel?: string;
};

function normalizeUrl(url: string) {
  if (!url) return url;
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `https://${url}`;
}

export default function ContactCard({
  locale,
  email,
  linkedinUrl,
  githubUrl,
  cvUrl,
  locationLabel,
  availabilityLabel,
}: Props) {
  const [copied, setCopied] = useState(false);

  const t = useMemo(() => {
    return locale === "es"
      ? {
          quick: "Contacto rápido",
          email: "Email",
          copy: "Copiar",
          copied: "Copiado ✓",
          cv: "Descargar CV",
          links: "Links",
          location: "Ubicación",
          availability: "Modalidad",
          open: "Abrir",
        }
      : {
          quick: "Quick contact",
          email: "Email",
          copy: "Copy",
          copied: "Copied ✓",
          cv: "Download CV",
          links: "Links",
          location: "Location",
          availability: "Availability",
          open: "Open",
        };
  }, [locale]);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // fallback simple
      const ok = window.prompt(
        locale === "es" ? "Copia este email:" : "Copy this email:",
        email
      );
      if (ok !== null) {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1600);
      }
    }
  };

  const linkedin = normalizeUrl(linkedinUrl);
  const github = normalizeUrl(githubUrl);

  return (
    <div className="rounded-2xl border border-zinc-700/50 bg-zinc-900/40 p-6 backdrop-blur">
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        {/* Left */}
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-zinc-100">{t.quick}</h3>

          <div className="mt-4">
            <div className="text-xs text-zinc-400">{t.email}</div>

            <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={`mailto:${email}`}
                className="truncate rounded-xl border border-zinc-700/60 bg-zinc-950/40 px-4 py-2 text-sm text-zinc-100 hover:bg-zinc-900/60"
                title={email}
              >
                {email}
              </a>

              <button
                type="button"
                onClick={onCopy}
                className="inline-flex items-center justify-center rounded-xl border border-zinc-700/60 bg-zinc-950/40 px-4 py-2 text-sm text-zinc-100 hover:bg-zinc-900/60"
              >
                {copied ? t.copied : t.copy}
              </button>
            </div>

            {(locationLabel || availabilityLabel) && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {locationLabel && (
                  <div className="rounded-xl border border-zinc-700/40 bg-zinc-950/30 p-4">
                    <div className="text-xs text-zinc-400">{t.location}</div>
                    <div className="mt-1 text-sm text-zinc-200">
                      {locationLabel}
                    </div>
                  </div>
                )}
                {availabilityLabel && (
                  <div className="rounded-xl border border-zinc-700/40 bg-zinc-950/30 p-4">
                    <div className="text-xs text-zinc-400">
                      {t.availability}
                    </div>
                    <div className="mt-1 text-sm text-zinc-200">
                      {availabilityLabel}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right */}
        <div className="w-full md:max-w-xs">
          <div className="text-xs text-zinc-400">{t.links}</div>

          <div className="mt-2 grid gap-2">
            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center justify-between rounded-xl border border-zinc-700/60 bg-zinc-950/40 px-4 py-2 text-sm text-zinc-100 hover:bg-zinc-900/60"
            >
              <span>LinkedIn</span>
              <span className="text-xs text-zinc-400">↗</span>
            </a>

            <a
              href={github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center justify-between rounded-xl border border-zinc-700/60 bg-zinc-950/40 px-4 py-2 text-sm text-zinc-100 hover:bg-zinc-900/60"
            >
              <span>GitHub</span>
              <span className="text-xs text-zinc-400">↗</span>
            </a>

            <a
              href={cvUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center justify-between rounded-xl border border-zinc-700/60 bg-zinc-950/40 px-4 py-2 text-sm text-zinc-100 hover:bg-zinc-900/60"
            >
              <span>{t.cv}</span>
              <span className="text-xs text-zinc-400">↗</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
