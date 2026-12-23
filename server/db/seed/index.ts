// npm run db:seed: adds the starting projects. Safe to re-run: existing rows are left alone.
import { drizzle } from "drizzle-orm/node-postgres";
import { projects } from "../schema";
import { projectSeed } from "./projects";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("Set DATABASE_URL first (see .env.example)");

const db = drizzle(url);
const added = await db.insert(projects).values(projectSeed).onConflictDoNothing().returning({ slug: projects.slug });
console.log(`Added ${added.length} of ${projectSeed.length} projects`);
await db.$client.end();
