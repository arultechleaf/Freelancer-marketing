import type { Skill } from "@/types/service";

export const skills: Skill[] = [
  // Frontend
  { name: "Angular", logo: "angular", color: "#dd0031", category: "frontend" },
  { name: "React", logo: "react", color: "#149eca", category: "frontend" },
  { name: "Next.js", logo: "nextjs", color: "#4b4b5c", category: "frontend" },
  { name: "TypeScript", logo: "typescript", color: "#3178c6", category: "frontend" },
  // Mobile
  { name: "React Native", logo: "react", color: "#00b4d8", category: "mobile" },
  // Backend
  { name: "Node.js", logo: "nodejs", color: "#5fa04e", category: "backend" },
  { name: "NestJS", logo: "nestjs", color: "#e0234e", category: "backend" },
  { name: "Express.js", logo: "express", color: "#353540", category: "backend" },
  { name: "Authentication", logo: "lock", color: "#f59e0b", category: "backend" },
  { name: "Blockchain", logo: "chain", color: "#6c5ce7", category: "backend" },
  // Databases
  { name: "MySQL", logo: "mysql", color: "#4479a1", category: "database" },
  { name: "MSSQL", logo: "database", color: "#cc2927", category: "database" },
];
