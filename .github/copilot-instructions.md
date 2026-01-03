### Repo snapshot

- Tech: Vite + React + TypeScript + Tailwind CSS v4
- Entry: `index.html` → `src/main.tsx`
- Dev: `npm run dev` (Vite HMR)
- Build: `npm run build` (runs `tsc -b` then `vite build`)
- Lint: `npm run lint`

### Goal for AI coding agents

Ship small, type-safe UI changes that follow existing patterns: typed React components, Tailwind-first styling, and a single-file i18n (`src/content/i18n.ts`). Avoid adding runtime dependencies.

### Big picture & patterns

- UI lives in `src/components`. Shared primitives are under `src/components/ui` (see `Button.tsx`). Compose small primitives into sections like `HeroSection.tsx` and `ProfileCard.tsx`.
- Copy is centralized in `src/content/i18n.ts` as a typed `copy` object. When adding strings: (1) extend `CopySchema`; (2) add values to both `copy.en` and `copy.es`.
- Styling uses Tailwind utilities + CSS vars in `src/index.css` (`--accent`, color tokens). Use `bg-[rgb(var(--accent))]` for accent backgrounds.
- Accessibility: simple ARIA patterns are used (e.g., `aria-pressed` for toggles). Keep keyboard handlers consistent.

### Quick actionable rules (follow these exactly)

1. No new runtime dependencies without approval. This project intentionally keeps the surface minimal.
2. Avoid `any`; export and reuse existing types (`Locale`, `CopySchema`).
3. For copy changes: always update `CopySchema` then `copy.en` and `copy.es` in `src/content/i18n.ts`.
4. For theme colors use CSS variable tokens from `src/index.css` rather than hard-coded hex values.
5. For interactive controls, preserve ARIA and keyboard handling patterns used in `src/components/LanguageToggle.tsx`.

### Relevant files (inspect before coding)

- `src/content/i18n.ts` — add typed copy keys here.
- `src/components/ui/Button.tsx` — variant styles (`primary` uses `--accent`).
- `src/components/LanguageToggle.tsx` — accessible toggle example.
- `src/components/HeroSection.tsx` & `src/components/ProfileCard.tsx` — composition examples consuming `copy` and `Button`.
- `src/index.css` — global tokens and visual effects.

### Developer workflows & checks

- Start dev: `npm install` → `npm run dev`.
- Build locally: `npm run build`. If build fails due to types, run `npx tsc --noEmit` to diagnose.
- Lint: `npm run lint`.

### Concrete examples

- Add a copy key: extend `CopySchema` in `src/content/i18n.ts`, then add `profile` object to both `copy.en` and `copy.es` (see existing `hero` section).
- Use accent background: `<div className="bg-[rgb(var(--accent))] text-black">…</div>` or use Button `variant="primary"`.

---

If you'd like, I can (1) expand the file with sample code snippets for the most common edits, or (2) add checklist items for PR reviews. Which do you prefer?
