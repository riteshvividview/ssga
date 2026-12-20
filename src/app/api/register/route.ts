import { FORMS, OLD_SITE_LIVE } from "@/constants/forms";
import { check } from "@/lib/registration/check";
import { canPay, canSave, newRef, payuRequest, save, siteUrl } from "@/lib/registration/server";

const MAX_BYTES = 200_000;
const fail = (error: string, status: number) => Response.json({ error }, { status });

/** Takes every registration form of the site. Answers with JSON; the form on the page acts on it. */
export async function POST(request: Request) {
  // only this site's own pages
  const origin = request.headers.get("origin");
  if (origin && (!URL.canParse(origin) || new URL(origin).host !== request.headers.get("host"))) return fail("Not allowed", 403);
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BYTES) return fail("That is too much text", 413);

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return fail("The form could not be read", 400);
  }
  const form = FORMS.find((f) => f.id === data.get("form"));
  if (!form) return fail("Unknown form", 400);
  // a field people never see; only robots fill it
  if (data.get("website")) return Response.json({ status: "received", ref: newRef() });

  const c = check(form, data);
  if (!c.ok) return fail(c.error, 422);
  if (!canSave() || (c.amount > 0 && !canPay())) return Response.json({ status: "offline", oldSite: OLD_SITE_LIVE && !form.interestOnly });

  const ref = newRef();
  const payment = c.amount ? "pending" : form.interestOnly ? "interest only" : "none";
  const saved = await save({ type: "registration", ref, form: form.id, title: form.title, at: new Date().toISOString(), chosen: c.summary, amount: c.amount, payment, details: c.details });
  if (!saved) return fail("Your details could not be sent just now. Nothing has been charged. Please try again, or call us.", 502);
  if (!c.amount) return Response.json({ status: "received", ref });
  return Response.json({ status: "pay", ...payuRequest({ ref, formId: form.id, amount: c.amount, summary: `${form.title}: ${c.summary}`, name: c.name, email: c.email, phone: c.phone, site: siteUrl(request) }) });
}
