import { barCostes, cashRegister, hotelLlmChat, shiftManagement } from "../assets";
import { IExperience, INavLink, IProject, ITechnology } from "../models/constants.model";

export const navLinks: ReadonlyArray<INavLink> = [
    { id: "projects" },
    { id: "work" },
    { id: "about" },
    { id: "contact" },
];

export const technologies: ReadonlyArray<ITechnology> = [
    // Backend · Core
    { id: 1,  name: "NestJS", category: "Backend · Core" },
    { id: 2,  name: "Node.js", category: "Backend · Core" },
    { id: 3,  name: "TypeScript", category: "Backend · Core" },
    { id: 4,  name: "Express", category: "Backend · Core" },
    { id: 5,  name: "JWT", category: "Backend · Core" },
    { id: 6,  name: "Google Apps Script", category: "Backend · Core" },
    // Database & ORM
    { id: 7,  name: "Prisma", category: "Database & ORM" },
    { id: 8,  name: "PostgreSQL", category: "Database & ORM" },
    { id: 9,  name: "MySQL", category: "Database & ORM" },
    { id: 10, name: "Supabase", category: "Database & ORM" },
    // Frontend
    { id: 11, name: "React", category: "Frontend" },
    { id: 12, name: "JavaScript", category: "Frontend" },
    { id: 13, name: "Tailwind CSS", category: "Frontend" },
    { id: 14, name: "Zustand", category: "Frontend" },
    // DevOps & Tools
    { id: 15, name: "Git", category: "DevOps & Tools" },
    { id: 16, name: "GitHub", category: "DevOps & Tools" },
    { id: 17, name: "Docker", category: "DevOps & Tools" },
    { id: 18, name: "Vercel", category: "DevOps & Tools" },
    { id: 20, name: "Swagger", category: "DevOps & Tools" },
    { id: 21, name: "Postman", category: "DevOps & Tools" },
    { id: 22, name: "Render", category: "DevOps & Tools" },
    // Applied AI
    { id: 23, name: "Claude API", category: "Applied AI" },
    { id: 24, name: "Gemini", category: "Applied AI" },
    { id: 25, name: "n8n", category: "Applied AI" },
    // Learning (DAM and the Bar Costes project)
    { id: 26, name: "Java", category: "Learning" },
    { id: 27, name: "Spring Boot", category: "Learning" },
];

// Display copy for experiences and projects lives in src/locales, keyed by slug.
export const experiences: ReadonlyArray<IExperience> = [
    { slug: "idPartners", metric: "−3h" },
    { slug: "henryTA" },
    { slug: "hospitality" },
];

export const projects: ReadonlyArray<IProject> = [
    {
        slug: "shiftManagementSystem",
        tags: ["nestjs", "prisma", "postgresql", "react", "typescript", "jwt", "jest", "github-actions"],
        image: { src: shiftManagement, width: 1920, height: 1020 },
        source_code_link: "https://github.com/NahuelArg/shift-management",
        app_link: "https://shift-management-livid.vercel.app",
    },
    {
        slug: "barCostes",
        tags: ["java", "spring-boot", "postgresql", "react", "typescript", "claude-api"],
        image: { src: barCostes, width: 900, height: 562 },
        source_code_link: "https://github.com/NahuelArg/bar-costes",
    },
    {
        slug: "hotelLlmChat",
        tags: ["gemini", "n8n", "javascript", "google-sheets"],
        image: { src: hotelLlmChat, width: 600, height: 430 },
        source_code_link: "https://github.com/NahuelArg/agent_conversational",
        video_link: "https://github.com/NahuelArg/agent_conversational/blob/main/demo-agente-hoteles.mp4",
    },
    {
        slug: "cashRegisterSystem",
        tags: ["react", "typescript", "nestjs", "postgresql", "prisma", "zustand"],
        image: { src: cashRegister, width: 1895, height: 861 },
        source_code_link: "https://github.com/NahuelArg/cash-register-mvp",
        app_link: "https://cash-register-mvp.vercel.app",
    },
    // Countries Info App - uncomment when screenshot is available
    // (its locale entry also needs a `highlights` list)
    // {
    //     slug: "countriesInfoApp",
    //     tags: ["express", "react", "javascript", "chart.js"],
    //     image: { src: countriesInfo, width: 0, height: 0 },
    //     source_code_link: "https://github.com/NahuelArg/Countries",
    // },
];
