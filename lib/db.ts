import { PrismaClient } from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"
const g = globalThis as any
export const db = g.db ?? new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) })
if (process.env.NODE_ENV !== "production") g.db = db
export const LABEL: Record<string, string> = { LEARNING: "Learnings", ECONOMY: "Economy & Finance", ARTICLE: "Stocks & News", PREDICTION: "Prediction", NOTE: "Note" }
export const visible = { published: true, private: false }
