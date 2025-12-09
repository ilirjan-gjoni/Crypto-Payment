import { Hono } from "hono";
import authRoutes from "./routes/auth.ts";
import products from "./routes/products.ts";
import orders from "./routes/orders.ts";
import payments from "./routes/payments.ts";
import webhook from "./routes/webhook.ts";
import workflow from  "./routes/workflow.ts";


const app = new Hono();

// mount all auth routes under /auth
app.route("/", authRoutes);

app.route("/", products);

app.route("/", orders);

app.route("/", payments);

//webhook
app.route("/", webhook);

//workflow
app.route("/", workflow);





Deno.serve(app.fetch);

