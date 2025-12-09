import {Hono} from "hono";
import crypto from "node:crypto"
import { Client } from "@upstash/workflow";

const client = new Client({ token: Deno.env.get("QSTASH_TOKEN")! });

const webhook = new Hono();

webhook.post("/webhook", async (c) => {
  const rawBody = await c.req.text();
  const signature = c.req.header("hmac");
  const secret = "56ZHLB-VGSK72-H2RGUN-8EZLWA";

  const computed = crypto.createHmac("sha512", secret)
    .update(rawBody)
    .digest("hex");

  if (computed !== signature) {
    return c.text("Invalid HMAC", 400);
  }

  const data = JSON.parse(rawBody);

 /* if (data.type === "payment" && data.status === "Paid") {
    console.log("Received payment callback:", data);
    // later: update orders + payments here
  } */

    if (/*data.type === "payment" && */data.status === "Paid") {

    const payload = {
    orderId: Number(data.orderId),                     // ensure it's a number
    receivedAmount: data.receivedAmount.toString(),    // convert numeric → string
    payCurrency: data.payCurrency,                     // as is
  };
    // enqueue workflow through QStash
    await client.trigger({
      url: "https://hono-api.ilirjan-gjoni.deno.net/workflow",
      body: payload, // pass oxapay data
    });
  } 

  return c.text("OK", 200);
});

export default webhook;