import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  courseInterest: text("course_interest"),
  message: text("message"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
