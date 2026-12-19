import { CONTACTS, SITE } from "@/constants/site";
import { SYNC_CONTACT, SYNC_TONES } from "@/constants/syncWithNature";
import { cn } from "@/lib/cn";
import { GUTTER } from "./Light";

export function SyncFooter({ tone = SYNC_TONES.earth, lead = true, register, light }: { tone?: string; lead?: boolean; register?: boolean; light?: boolean }) {
  const ink = light ? { "--fi": "#17301f", "--fa": "#2f6a45", "--fh": "#8a5a12", "--fb": "#F4EFD8" } : { "--fi": "#f1e6cf", "--fa": "#f2b45c", "--fh": "#f2c98a", "--fb": "#120d09" };
  return (
    <footer id="contact" data-tone={tone} aria-label="Contact" style={ink as React.CSSProperties} className={cn("relative text-[var(--fi)]", GUTTER)}>
      <div className="mx-auto grid max-w-[96rem] gap-12 py-[clamp(2.5rem,7svh,5rem)] md:grid-cols-12">
        <div className="md:col-span-5">
          {lead && (
            <>
              <p className="font-label text-xs tracking-[0.3em] text-[var(--fa)] uppercase">Contact</p>
              <a href={`tel:${SYNC_CONTACT.phone}`} className="mt-4 block font-display text-[clamp(2rem,1.4rem+2.2vw,3.4rem)] tabular-nums hover:text-[var(--fh)]">{SYNC_CONTACT.phone}</a>
              <a href={`mailto:${SYNC_CONTACT.email}`} className="mt-2 block text-lg underline-offset-4 hover:underline">{SYNC_CONTACT.email}</a>
              {register && (
                <a href={`tel:${SYNC_CONTACT.phone}`} className="mt-8 inline-block rounded-full border border-[var(--fa)] px-7 py-3 font-label text-xs tracking-[0.24em] text-[var(--fh)] uppercase transition-colors hover:bg-[var(--fa)] hover:text-[var(--fb)]">REGISTER</a>
              )}
            </>
          )}
          <h2 className={cn(lead && "mt-14", "text-[length:var(--text-h3)] leading-tight")}>{SITE.name}</h2>
          <address className="mt-3 max-w-sm leading-relaxed text-[var(--fi)]/75 not-italic">{SITE.address}</address>
        </div>
        <dl className="gap-x-12 md:col-span-7 md:columns-2">
          {CONTACTS.map(([label, phone]) => (
            <div key={label} className="flex break-inside-avoid items-baseline justify-between gap-4 border-b border-[var(--fi)]/15 py-3">
              <dt className="text-sm text-[var(--fi)]/75">{label}</dt>
              <dd>
                <a href={`tel:${phone.replace("-", "")}`} className="tabular-nums transition-colors hover:text-[var(--fh)]">{phone}</a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="mx-auto max-w-[96rem] border-t border-[var(--fi)]/15 py-8 text-xs text-[var(--fi)]/60">
        © {SITE.name} · Canopy rendered in Blender from Poly Haven trees (CC0).
      </p>
    </footer>
  );
}
