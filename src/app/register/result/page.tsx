import type { Metadata } from "next";
import { Suspense } from "react";
import { PlainPage } from "@/components/layout/PlainPage";
import { resultIsGenuine } from "@/lib/registration/server";

export const metadata: Metadata = { title: "Payment", robots: { index: false } };

const ONE = (v: string | string[] | undefined) => (typeof v === "string" ? v : "");

/** What PayU answered. The address is signed by the server, so a made-up "paid" link is not believed. */
async function Answer({ searchParams }: PageProps<"/register/result">) {
  const q = await searchParams;
  const [ref, status, seal] = [ONE(q.ref), ONE(q.status), ONE(q.seal)];
  const known = resultIsGenuine(ref, status, seal);
  const paid = known && status === "paid";
  return (
    <>
      <span aria-hidden className={`mx-auto grid size-24 place-items-center rounded-full text-[2.6rem] text-white ${paid ? "bg-[#2f6a45]" : "bg-[#96661c]"}`}>{paid ? "✓" : "!"}</span>
      <h1 id="rr-title" className="mt-8 text-[clamp(2.4rem,1.5rem+3.4vw,4.8rem)] leading-[1.04]! tracking-[-0.035em] text-balance">{paid ? "Thank you" : known ? "The payment did not go through" : "We could not find this payment"}</h1>
      <p className="mx-auto mt-5 max-w-[34rem] text-[1.15rem] leading-relaxed">
        {paid
          ? "Your payment has been received and the Ashram will contact you."
          : known
            ? "Your registration is not complete. If money has left your account, it is refunded as described in the refund policy."
            : "If you have just paid, please call the Ashram with your name and phone number."}
      </p>
      {known && (
        <p className="mt-6 inline-block rounded-2xl border-2 border-dashed border-[#7a3413]/50 bg-white px-6 py-4">
          Reference <strong className="block text-[1.2rem] font-medium break-all">{ref}</strong>
        </p>
      )}
      <p className="mt-8 flex flex-wrap justify-center gap-3">
        <a href={paid ? "/" : "/register"} className="rounded-full bg-[#7a3413] px-7 py-3 font-label text-sm tracking-[0.18em] text-white uppercase">{paid ? "Back to Home" : "Try again"}</a>
        <a href="tel:9095383940" className="rounded-full border border-[#7a3413]/50 px-7 py-3 font-label text-sm tracking-[0.18em] text-[#7a3413] uppercase">Call 9095383940</a>
      </p>
      {!paid && <p className="mt-6"><a href="/privacy-policy#refund" className="underline underline-offset-4">Refund policy</a></p>}
    </>
  );
}

export default function Page(props: PageProps<"/register/result">) {
  return (
    <PlainPage current="/register" foot="#24110a" still>
      <section data-tone="#fdf8ee" data-no-split className="relative grid min-h-[88svh] place-items-center bg-[#fdf8ee] px-[var(--space-gutter)] pt-36 pb-20 text-center text-[#2b1a10]">
        <div>
          <Suspense fallback={<p className="text-[1.3rem]">Checking the payment…</p>}>
            <Answer {...props} />
          </Suspense>
        </div>
      </section>
    </PlainPage>
  );
}
