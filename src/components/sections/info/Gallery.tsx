"use client";

import { useRef, useState } from "react";
import Image from "next/image";

/** The Ashram's own photographs: file, width, height, what it shows, album. */
const PHOTOS = [
  ["/images/inner-balance/grove-devotees.webp", 2160, 1239, "Devotees under the trees of the Ashram", "The grove"],
  ["/images/uttaradhikari/shower-full.jpg", 589, 851, "A shower of flower petals", "Utsavas"],
  ["/images/ashram/places/sai-darbar-hq.jpg", 1121, 1402, "Sai Darbar", "Sacred places"],
  ["/images/sarva-dosha/banyan.webp", 1600, 907, "Worship among the hanging roots of the banyan", "Utsavas"],
  ["/images/yoga/kids-arms.webp", 947, 553, "Children meditating under the trees", "Yoga"],
  ["/images/our-master/sadguruji-among-leaves.jpg", 728, 686, "Sadguruji among the leaves", "The grove"],
  ["/images/ashram/places/garuda-kshetra-hq.jpg", 1121, 1402, "Garuda Kshetra", "Sacred places"],
  ["/images/sarva-dosha/hero.webp", 2000, 1133, "The great tree during the Maha Yajna", "Utsavas"],
  ["/images/yoga/grove-practice-3.webp", 768, 576, "Sadguruji leading the practice in the grove", "Yoga"],
  ["/images/uttaradhikari/havan.jpg", 589, 851, "Offerings to the havan", "Utsavas"],
  ["/images/ashram/places/divine-clock-hq.jpg", 1121, 1402, "Divine Clock", "Sacred places"],
  ["/images/contributions/annadana.webp", 1106, 737, "Annadana Seva", "Seva"],
  ["/images/our-master/ashram-trees.jpg", 720, 900, "The trees of the Ashram", "The grove"],
  ["/images/yoga/ashram-seva.webp", 1024, 509, "Volunteers washing the courtyard", "Seva"],
  ["/images/uttaradhikari/procession.jpg", 1280, 856, "A procession at the Ashram", "Utsavas"],
  ["/images/ashram/places/navagraha-shanti-kund-hq.jpg", 1121, 1402, "Navagraha Shanti Kund", "Sacred places"],
  ["/images/yoga/grove-practice-4.webp", 768, 576, "Practice under the trees", "Yoga"],
  ["/images/uttaradhikari/flower-path.jpg", 704, 851, "Walking a path of flowers", "Utsavas"],
  ["/images/sarva-dosha/where.webp", 1600, 949, "Puja beneath the great tree", "The grove"],
  ["/images/yoga/kids-headstand.webp", 947, 553, "Children at the yoga camp", "Yoga"],
  ["/images/ashram/places/abhaya-murthula-kshetra-hq.jpg", 1121, 1402, "Abhaya Murthula Kshetra", "Sacred places"],
  ["/images/contributions/ayur-yogic.webp", 660, 300, "Medicine given to a devotee", "Seva"],
  ["/images/uttaradhikari/doorway.jpg", 1280, 856, "Entering beneath an arch of flowers", "Utsavas"],
  ["/images/yoga/grove-practice-2.webp", 768, 576, "A full gathering in the grove", "Yoga"],
] as const;
const ALBUMS = ["All", "The grove", "Sacred places", "Utsavas", "Seva", "Yoga"] as const;

export function Gallery() {
  const [album, setAlbum] = useState<string>("All");
  const [at, setAt] = useState<number | null>(null);
  const box = useRef<HTMLDialogElement>(null);
  const shown = PHOTOS.filter((p) => album === "All" || p[4] === album);
  const photo = at === null ? null : shown[at];
  const step = (d: number) => setAt((n) => (n === null ? n : (n + d + shown.length) % shown.length));
  const open = (i: number) => {
    setAt(i);
    box.current?.showModal();
  };

  return (
    <section data-tone="#14110e" data-no-split aria-labelledby="ga-title" className="relative bg-[#14110e] px-[clamp(0.75rem,2vw,2rem)] pt-[clamp(8rem,18svh,10.5rem)] pb-[clamp(3rem,8svh,5rem)] text-[#f3ead9]">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6 px-2">
        <h1 id="ga-title" className="text-[clamp(2.8rem,1.6rem+4.6vw,6.4rem)] leading-[0.98]! tracking-[-0.04em]">Gallery</h1>
        <div role="group" aria-label="Choose an album" className="flex flex-wrap gap-2">
          {ALBUMS.map((a) => (
            <button key={a} type="button" aria-pressed={a === album} onClick={() => setAlbum(a)} className="cursor-pointer rounded-full border border-[#f3ead9]/30 px-5 py-2 transition-colors hover:border-[#f3ead9] aria-pressed:bg-[#f3ead9] aria-pressed:text-[#14110e]">{a}</button>
          ))}
        </div>
      </div>
      <ul className="mt-10 columns-2 gap-3 md:columns-3 xl:columns-4">
        {shown.map(([src, w, h, alt], i) => (
          <li key={src} className="mb-3 break-inside-avoid">
            <button type="button" onClick={() => open(i)} aria-label={`Open: ${alt}`} className="group relative block w-full cursor-zoom-in overflow-hidden rounded-lg">
              <Image src={src} alt={alt} width={w} height={h} priority={i < 4} sizes="(min-width: 1280px) 24vw, (min-width: 768px) 32vw, 48vw" className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.04]" />
              <span className="absolute inset-x-0 bottom-0 translate-y-full bg-[#14110e]/80 px-4 py-2.5 text-left text-sm transition-transform group-hover:translate-y-0 group-focus-visible:translate-y-0">{alt}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={box}
        aria-label="Photograph"
        onClose={() => setAt(null)}
        onClick={(e) => e.target === e.currentTarget && box.current?.close()}
        onKeyDown={(e) => (e.key === "ArrowRight" ? step(1) : e.key === "ArrowLeft" ? step(-1) : undefined)}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-[#14110e]/95 text-[#f3ead9] backdrop:bg-transparent"
      >
        {photo && (
          <div className="pointer-events-none flex h-full flex-col">
            <div className="flex justify-end p-4">
              <button type="button" onClick={() => box.current?.close()} className="pointer-events-auto cursor-pointer rounded-full border border-[#f3ead9]/40 px-5 py-2">Close</button>
            </div>
            <div className="relative min-h-0 flex-1">
              <Image src={photo[0]} alt={photo[3]} fill sizes="100vw" className="object-contain" />
            </div>
            <div className="pointer-events-auto flex items-center justify-center gap-6 p-5">
              <button type="button" aria-label="Previous" onClick={() => step(-1)} className="size-11 cursor-pointer rounded-full border border-[#f3ead9]/40">←</button>
              <p aria-live="polite" className="min-w-[12rem] text-center">{photo[3]}</p>
              <button type="button" aria-label="Next" onClick={() => step(1)} className="size-11 cursor-pointer rounded-full border border-[#f3ead9]/40">→</button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
