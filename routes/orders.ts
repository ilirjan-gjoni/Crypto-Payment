import {Hono} from "hono";
import {db} from "../db/index.ts";
import {orders} from "../db/schema.ts";
import { createOrderSchema } from "../validators/orders.ts";

const order = new Hono;
// Create a new order
order.post("/orders", async (c) => {
  try {
    const body = await c.req.json();
    const parsed = createOrderSchema.safeParse(body);

    if (!parsed.success) {
      return c.json({ error: parsed.error.flatten() }, 400);
    }

    const [order] = await db.insert(orders).values({
      userId: parsed.data.userId,
      productId: parsed.data.productId,
      status: "pending",
      description: parsed.data.description,
    }).returning();

    return c.json(order);

  } catch (err) {
    console.error(err);
    return c.json({ error: "Failed to create order" }, 500);
  }
});

export default order ;