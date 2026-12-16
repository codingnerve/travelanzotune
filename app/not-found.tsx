import { CallButton, LinkButton } from "./components/ui";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-28 text-center">
      <p className="font-mono text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">404 · Signal lost</p>
      <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-forest-900 sm:text-5xl">
        This road doesn&apos;t go anywhere.
      </h1>
      <p className="mt-4 text-ink-soft">The page you&apos;re looking for has moved or never existed. Let&apos;s get you back on route.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <LinkButton href="/" variant="forest">Back to Home</LinkButton>
        <CallButton />
      </div>
    </section>
  );
}
