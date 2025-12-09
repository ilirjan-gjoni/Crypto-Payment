import { Hono } from "hono";
import { serve } from "@upstash/workflow/hono";
import { updateTables } from "../jobs/updateTables.ts";
import type { Payload } from "../jobs/updateTables.ts";
import { sendDeliveryEmail } from "../jobs/sendDeliveryEmail.ts";

const workflow = new Hono();

workflow.post("/workflow",
  serve(async (context) => {
    const { orderId, receivedAmount, payCurrency } = context.requestPayload as Payload;

   await context.run("update-tables", () => 
      updateTables({ orderId, receivedAmount, payCurrency })
    );
      
   await context.run("send-delivery-email", () =>
      sendDeliveryEmail({ orderId })
    );
  })
);

export default workflow;
