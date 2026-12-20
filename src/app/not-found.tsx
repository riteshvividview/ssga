import type { Metadata } from "next";
import Image from "next/image";
import { PlainPage } from "@/components/layout/PlainPage";

export const metadata: Metadata = { title: "Page not found" };

const WAYS = [["Home", "/"], ["Utsava", "/utsava"], ["Health & Wellness", "/health-and-wellness"], ["Register", "/register"], ["Calendar", "/calendar"], ["Contact", "/contact"]] as const;

export default function NotFound() {
  return (
    <PlainPage current="" foot="#120a14" still>
      <section data-tone="#1a0f1c" data-no-split aria-labelledby="nf-title" className="relative flex min-h-svh flex-col justify-end overflow-hidden bg-[#1a0f1c] text-white">
        <Image src="/images/nature/dusk-silhouette.jpg" alt="A great tree against the last light of evening" fill priority sizes="100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(26,15,28,0.95)_10%,rgba(26,15,28,0.2)_70%)]" />
        <div className="relative px-[var(--space-gutter)] pt-40 pb-16">
          <h1 id="nf-title" className="max-w-[11em] text-[clamp(2.6rem,1.5rem+4.6vw,6rem)] leading-[1]! tracking-[-0.04em] text-balance">This path ends at a tree</h1>
          <p className="mt-5 max-w-[30rem] text-[1.15rem] leading-relaxed">The page you are looking for is not here. Sit for a moment, then choose another way.</p>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {WAYS.map(([t, h]) => (
              <li key={h}><a href={h} className="block rounded-full border border-white/50 px-6 py-2.5 transition-colors hover:bg-white hover:text-[#1a0f1c]">{t}</a></li>
            ))}
          </ul>
        </div>
      </section>
    </PlainPage>
  );
}
