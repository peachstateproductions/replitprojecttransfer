import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===

// Showcase projects (Case Studies)
export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  clientSector: text("client_sector").notNull(), // e.g. "B2B SaaS", "Fintech"
  summary: text("summary").notNull(),
  strategicInsight: text("strategic_insight").notNull(), // The "aha" moment
  imageUrl: text("image_url").notNull(),
});

// Leads from "Let's Fix the System"
export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  company: text("company"),
  challenge: text("challenge").notNull(), // "What is your biggest marketing frustration?"
  createdAt: timestamp("created_at").defaultNow(),
});

// === SCHEMAS ===

export const insertProjectSchema = createInsertSchema(projects).omit({ id: true });
export const insertLeadSchema = createInsertSchema(leads).omit({ id: true, createdAt: true });

// === EXPLICIT TYPES ===

export type Project = typeof projects.$inferSelect;
export type InsertProject = z.infer<typeof insertProjectSchema>;

export type Lead = typeof leads.$inferSelect;
export type InsertLead = z.infer<typeof insertLeadSchema>;

// API Types
export type ProjectResponse = Project;
export type CreateLeadRequest = InsertLead;
