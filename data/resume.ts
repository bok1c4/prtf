import type { ResumeData } from "@/types";

/** The downloadable CV in public/ is printed from /resume, which renders
 *  the site data (command in README.md). */
export const resume: ResumeData = {
  url: "/Boris_Nikolic_CV.pdf",
  label: "Download CV",
  updated: "December 2026",
  aiAgents: {
    title: "How I build with AI agents",
    items: [
      {
        lead: "Decisions first, in writing.",
        detail:
          "Goals, constraints and trade-offs are settled in a design document and a task-by-task plan, committed next to the code; I approve both before any code is written.",
      },
      {
        lead: "Agents build, separate agents review.",
        detail:
          "One agent implements each task, tests first; a different agent reviews it before the next task starts, and a final review covers the whole project. Every decision the plan did not foresee is logged with its reason and its cost if wrong.",
      },
      {
        lead: "I verify, not the report.",
        detail:
          "I run the tests and open the running app myself before anything ships, and nothing leaves the machine without my approval. Examples: Rootkit (React/TypeScript, 220 tests), Arena (functional ECS game, 73 tests).",
      },
    ],
  },
};
