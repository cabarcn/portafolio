import Button from "./ui/Button";

export interface HeroContent {
  title: string;
  subtitle: string;
  description: string;
  ctaPrimary: string;
  ctaSecondary: string;
}

export interface HeroSectionProps {
  hero: HeroContent;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
}

export default function HeroSection({
  hero,
  onPrimaryClick,
  onSecondaryClick,
}: HeroSectionProps) {
  return (
    <header className="mb-16">
      <p className="mb-4 inline-block rounded-full border border-zinc-700/60 bg-zinc-900/60 px-4 py-1 text-sm text-zinc-300 backdrop-blur">
        {hero.title}
      </p>

      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
        {hero.subtitle}
      </h1>

      <p className="mt-4 max-w-2xl text-lg text-zinc-300 whitespace-pre-line">
        {hero.description}
      </p>

      <div className="mt-8 flex gap-4">
        <Button variant="ghost" onClick={onPrimaryClick}>
          {hero.ctaPrimary}
        </Button>

        <Button variant="ghost" onClick={onSecondaryClick}>
          {hero.ctaSecondary}
        </Button>
      </div>
    </header>
  );
}
