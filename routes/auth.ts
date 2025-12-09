import { Hono } from "hono";
import { hash } from "bcrypt"; // or argon2
import { db } from "../db/index.ts";
import { users } from "../db/schema.ts";
import { signupSchema } from "../validators/auth.ts";

const auth = new Hono();

auth.post("/signup", async (c) => {
  const body = await c.req.json();
  const parsed = signupSchema.safeParse(body);

  if (!parsed.success) {
    return c.json({ error: parsed.error.flatten() }, 400);
  }

  const { email, password } = parsed.data;
  const passwordHash = await hash(password, 10);

  const [user] = await db
    .insert(users)
    .values({ email: email.toLowerCase(), passwordHash })
    .returning({ id: users.id, email: users.email });

  return c.json({ user }, 201);
});




// GET all users
auth.get("/users", async (c) => {
  try {
  const rows = await db.select().from(users);
  return c.json(rows);
  } catch (err) {
    console.log(err);
    return c.json({err: "Failed to fetch users"}, 500);
  }
});

export default auth;
