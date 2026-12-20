import { canSave, payuReplyIsGenuine, resultPath, save, siteUrl } from "@/lib/registration/server";

/** PayU sends the visitor back here after a payment, paid or not. */
export async function POST(request: Request) {
  const go = (path: string) => Response.redirect(siteUrl(request) + path, 303);
  let d: Record<string, string>;
  try {
    d = Object.fromEntries([...(await request.formData())].map(([k, v]) => [k, String(v)]));
  } catch {
    return go("/register/result");
  }
  if (!payuReplyIsGenuine(d)) return go("/register/result");
  const paid = d.status === "success";
  if (canSave()) await save({ type: "payment", ref: d.txnid, form: d.udf1, at: new Date().toISOString(), payment: paid ? "paid" : d.status, amount: d.amount, payuId: d.mihpayid, mode: d.mode, message: d.error_Message });
  return go(resultPath(d.txnid!, paid ? "paid" : "failed"));
}

/** A cancelled payment sometimes comes back with a plain visit. */
export function GET(request: Request) {
  return Response.redirect(`${siteUrl(request)}/register/result`, 303);
}
