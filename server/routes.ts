import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // === Projects ===
  app.get(api.projects.list.path, async (req, res) => {
    const projects = await storage.getProjects();
    res.json(projects);
  });

  // === Leads ===
  app.post(api.leads.create.path, async (req, res) => {
    try {
      const input = api.leads.create.input.parse(req.body);
      const lead = await storage.createLead(input);
      res.status(201).json(lead);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Seed data if empty
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existing = await storage.getProjects();
  if (existing.length === 0) {
    const seeds = [
      {
        title: "The Silent Launch",
        clientSector: "B2B SaaS",
        summary: "A Series B startup was launching features weekly but seeing zero adoption.",
        strategicInsight: "Customers didn't need more features; they needed a framework to understand how the product fit their workflow.",
        imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      },
      {
        title: "Rebranding the Giant",
        clientSector: "Manufacturing",
        summary: "A legacy manufacturer looked outdated against digital-native competitors.",
        strategicInsight: "We stopped talking about 'tradition' and started talking about 'precision'—shifting the narrative from old to expert.",
        imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
      },
      {
        title: "Content to Conversion",
        clientSector: "Fintech",
        summary: "The company was producing 20 blog posts a month with high traffic but low leads.",
        strategicInsight: "The content was answering 'what' questions (educational) but missing 'how' questions (operational), which drive purchasing intent.",
        imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
      }
    ];

    for (const seed of seeds) {
      await storage.createProject(seed);
    }
  }
}
