import type { TerminalResponses } from "@/types"

// Hand-written terminal output. Commands like `projects` and `contact` are built
// from the other data files in lib/terminal.ts so they never go out of date.
export const TERMINAL_RESPONSES: TerminalResponses = {
  about: [
    "Full-Stack Developer @ PMsquare · 2+ yrs",
    "B.E. Computer Engineering · IOE-ERC Dharan",
    "Shipped AI search, zero-downtime CI/CD, AWS infra",
  ].join("\n"),
  skills: [
    "JS/TS · Python · React · Next.js · NestJS · Express · FastAPI",
    "PostgreSQL · MongoDB · Redis · Prisma · Sequelize · Drizzle",
    "AWS · Docker · GitHub Actions · Terraform · WebSocket · SSE",
  ].join("\n"),
  experience: [
    "Assoc. Full-Stack Dev | PMsquare | Sep 2024–now",
    "  40% faster loads · CI/CD · vector search · OAuth",
    "Backend Intern | PMsquare | Jun–Aug 2024",
    "  AWS services · FastAPI · React refactoring",
  ].join("\n"),
}
