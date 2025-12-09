import { db } from "../db/index.ts";
import { orders, payments } from "../db/schema.ts";
import { eq } from "drizzle-orm";

export type Payload = {
  orderId: number;
  receivedAmount: string;
  payCurrency: string;
};

export async function updateTables({ orderId, receivedAmount, payCurrency }: Payload) {
  // update order
  await db.update(orders)
    .set({ status: "paid", receivedAmount, payCurrency })
    .where(eq(orders.id, orderId));

  // update payment
  await db.update(payments)
    .set({ status: "paid" })
    .where(eq(payments.orderId, orderId));
}
