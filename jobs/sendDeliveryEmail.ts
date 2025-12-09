import { db } from "../db/index.ts";
import { orders, users, products } from "../db/schema.ts";
import { eq } from "drizzle-orm";
import { Resend } from "resend";


// type for clarity
export type EmailPayload = {
  orderId: number;
};


export async function sendDeliveryEmail({ orderId }: EmailPayload) {
  // 1️ Get order with product + user
  const [order] = await db.select().from(orders).where(eq(orders.id, orderId));
  if (!order) throw new Error(`Order ${orderId} not found`);

  // 2 Idempotency check
  if (order.deliverySentAt) {
    console.log(`Email already sent for order ${orderId}`);
    return;
  }

  // 3️ Fetch related product and user
  const [product] = await db.select().from(products).where(eq(products.id, order.productId));
  const [user] = await db.select().from(users).where(eq(users.id, order.userId));
  if (!product || !user) throw new Error("Missing product or user");

  // 4️ Send email via Resend
  const resend = new Resend(Deno.env.get("RESEND_API_KEY")!);

  await resend.emails.send({
    from: "Store <onboarding@resend.dev>", // Resend default test domain
    to: user.email,
    subject: "Your Product Delivery",
    text: `This is the URL of your order: ${product.deliveryUrl}`,
  });

  console.log(`Delivery email sent to ${user.email} for order ${orderId}`);

  // 5️ Mark as sent
  await db
    .update(orders)
    .set({ deliverySentAt: new Date() })
    .where(eq(orders.id, orderId));
}
