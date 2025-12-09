import {Hono} from "hono";
import {db} from "../db/index.ts";
import {orders} from "../db/schema.ts";
import {payments} from  "../db/schema.ts";
import { eq } from "drizzle-orm";
import "@std/dotenv/load";


const payment = new Hono;

payment.post("/orders/:orderId/pay", async (c) => {
  try {
    const { orderId } = c.req.param();

    // 1. Get the order (optional but good practice to check it exists)
    const [order] = await db.select().from(orders).where(eq(orders.id, Number(orderId)));
    if (!order) {
      return c.json({ error: "Order not found" }, 404);
    }

    // 2. Prepare OxaPay body
    const oxabody = {
      merchant: Deno.env.get("OXAPAY_MERCHANT_ID")!, // keep merchant in .env
      amount: 0.1 , // you might calculate from order/product later
      currency: "USDT",
      lifeTime: 30,
      feePaidByPayer: 0,
      underPaidCover: 2.5,
      callbackUrl: "https://hono-api.ilirjan-gjoni.deno.net/webhook",
      returnUrl: "https://example.com/success",
      description: order.description,
      orderId: order.id.toString(),
      email: "ilirjangjoni@outlook.com", // you can pull from users table
    };

    // 3. Call OxaPay API
    const res = await fetch("https://api.oxapay.com/merchants/request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(oxabody),
    });

    const data = await res.json();

    if (data.result !== 100) {
      return c.json({ error: data.message ?? "OxaPay error" }, 400);
    }

    // 4. Save payment attempt
    const [payment] = await db.insert(payments).values({
      orderId: Number(orderId),
      trackId: data.trackId,
      payLink: data.payLink,
      status: "pending",
    }).returning();

    // 5. Return payLink to frontend
    return c.json({ payLink: payment.payLink });

  } catch (err) {
    console.error(err);
    return c.json({ error: "Failed to create payment" }, 500);
  }
});


export default payment;