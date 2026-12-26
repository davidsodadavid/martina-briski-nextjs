"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { notifyAdmin, newsletterLine } from "@/lib/adminMessage";
import { verifyTurnstile } from "@/lib/turnstile";
import { getDictionary, getLocale } from "@/lib/i18n";
import { subscribeToNewsletter } from "@/lib/newsletter";
import { requireAdmin } from "@/lib/auth";

export type OrderFormState = { error?: string; success?: boolean };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitOrder(
  productId: string,
  _prevState: OrderFormState,
  formData: FormData
): Promise<OrderFormState> {
  const t = (await getDictionary(await getLocale())).forms;
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "")
    .trim()
    .toLowerCase();
  const phone = String(formData.get("phone") || "").trim();
  const address = String(formData.get("address") || "").trim();
  const city = String(formData.get("city") || "").trim();
  const postalCode = String(formData.get("postalCode") || "").trim();
  const country = String(formData.get("country") || "").trim();
  const message = String(formData.get("message") || "").trim();
  const consent = formData.get("consent") === "on";
  const quantity = Math.max(
    1,
    parseInt(String(formData.get("quantity") || "1"), 10) || 1
  );

  if (!name) {
    return { error: t.enterName };
  }
  if (!EMAIL_RE.test(email)) {
    return { error: t.invalidEmail };
  }
  if (!address || !city || !postalCode) {
    return { error: t.enterAddress };
  }
  if (!consent) {
    return {
      error: t.consentRequired,
    };
  }

  if (!(await verifyTurnstile(formData.get("cf-turnstile-response")))) {
    return { error: t.botCheckFailed };
  }

  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product || !product.published) {
    return { error: t.productUnavailable };
  }

  const price = product.discountPrice ?? product.price;
  await prisma.order.create({
    data: {
      productId,
      productName: product.name,
      price,
      quantity,
      name,
      email,
      phone: phone || null,
      address,
      city,
      postalCode,
      country: country || null,
      message: message || null,
    },
  });

  const newsletter = formData.get("newsletter") === "on";
  await notifyAdmin({
    name,
    email,
    topic: `Narudžba: ${product.name}`,
    lines: [
      `Nova narudžba (detalji u Orders).`,
      `Količina: ${quantity} × ${price.toFixed(2)} €`,
      phone && `Telefon: ${phone}`,
      `Adresa: ${address}, ${postalCode} ${city}${country ? `, ${country}` : ""}`,
      message && `Poruka: ${message}`,
      newsletterLine(newsletter),
    ],
  });

  // GDPR: only add to the newsletter list if the visitor ticked the opt-in.
  if (newsletter) {
    await subscribeToNewsletter(email, name);
  }

  revalidatePath("/admin/orders");
  revalidatePath("/admin/messages");
  revalidatePath("/admin/subscribers");

  return { success: true };
}

export async function deleteOrder(id: string) {
  await requireAdmin();
  await prisma.order.delete({ where: { id } });
  revalidatePath("/admin/orders");
}
