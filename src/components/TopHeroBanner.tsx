import ConnectingDotsCanvas from "./ConnectingDotsCanvas";
import Button from "./ui/Button";
import type { Locale } from "../content/i18n";

const isMobile =
  typeof window !== "undefined" &&
  window.matchMedia("(max-width: 768px)").matches;

<ConnectingDotsCanvas
  className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
  density={isMobile ? 0.7 : 1.12}
  maxDistance={isMobile ? 110 : 155}
  speed={isMobile ? 0.18 : 0.26}
  mouseRadius={isMobile ? 140 : 240}
  mouseBoost={isMobile ? 0.4 : 0.8}
  clusterRight
  clusterTop
  clusterStrength={isMobile ? 0.55 : 0.85}
  stars
  starsCount={isMobile ? 60 : 140}
  starsOpacity={isMobile ? 0.14 : 0.18}
/>;

type Props = {
  locale: Locale;
  onExplore?: () => void;
};

export default function TopHeroBanner({ locale, onExplore }: Props) {
  const content =
    locale === "es"
      ? {
          hello: "Hola, mi nombre es",
          name: "CristDEV",
          subtitle: "Full stack / Data Engineer / Integración de IA",
          cta: "Explorar",
        }
      : {
          hello: "Hi, my name is",
          name: "CristDEV",
          subtitle: "Full-Stack Developer / Data Engineer / AI Integration",
          cta: "Explore",
        };

  return (
    <section
      className="relative w-full overflow-hidden bg-zinc-950
    min-h.[90svh]
    md:h-screen"
    >
      {/* canvas solo arriba */}
      <ConnectingDotsCanvas className="pointer-events-none absolute inset-0 h-full w-full opacity-70" />

      {/* overlay para contraste */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-zinc-950/20 via-zinc-950/55 to-zinc-950/85" />

      <div className="relative z-10 mx-auto flex min-h-[85vh] max-w-5xl flex-col items-center justify-center px-6 text-center">
        <p className="text-sm text-zinc-300 sm:text-lg">
          {content.hello}{" "}
          <span className="font-semibold text-rose-400">{content.name}</span>.
        </p>

        <h1
          className="
            mt-4 max-w-3xl font-semibold tracking-tight text-zinc-100
            text-2xl
            sm:text-1xl
            md:text-2xl
            "
        >
          {content.subtitle}
        </h1>
        <div className="mt-7">
          <Button variant="primary" onClick={onExplore}>
            <span className="inline-flex items-center gap-3 text-base sm:text-lg px-3">
              {content.cta}
            </span>
          </Button>
        </div>
      </div>
    </section>
  );
}
