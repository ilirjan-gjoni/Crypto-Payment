import { pgTable, serial, text,numeric,integer, timestamp } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});


export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  priceUsd: numeric("price_usd", { precision: 10, scale: 2 }).notNull(),
  description: text("description"),
  deliveryUrl: text("delivery_url").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});


export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  userId: integer("userId").references(() => users.id).notNull(),
  productId: integer("productId").references(() => products.id).notNull(),
  status: text("status").notNull(), // pending / paid / failed
  receivedAmount: numeric("receivedAmount", { precision: 20, scale: 8 }),
  payCurrency: text("payCurrency"), // TRX, USDT, BTC
  description: text("description").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  deliverySentAt: timestamp("delivery_sent_at"),
});


export const payments = pgTable("payments", {
  id: serial("id").primaryKey(),
  orderId: integer("order_id").notNull().references(() => orders.id), // link to orders table
  trackId: text("track_id").notNull().unique(), // from OxaPay response
  payLink: text("pay_link").notNull(),          // checkout URL
  status: text("status").$type<"pending" | "paid" | "failed">().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});