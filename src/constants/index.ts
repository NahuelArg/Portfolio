import { barCostes, cashRegister, hotelLlmChat, shiftManagement } from "../assets";
import { IExperience, INavLink, IProject, ITechnology } from "../models/constants.model";

export const navLinks: ReadonlyArray<INavLink> = [
    { id: "projects" },
    { id: "work" },
    { id: "about" },
    { id: "contact" },
];

export const technologies: ReadonlyArray<ITechnology> = [
    // Server
    { id: 1,  name: "NestJS", category: "server" },
    { id: 2,  name: "Node.js", category: "server" },
    { id: 3,  name: "TypeScript", category: "server" },
    { id: 4,  name: "Express", category: "server" },
    { id: 5,  name: "JWT", category: "server" },
    { id: 6,  name: "Google Apps Script", category: "server" },
    // Database & ORM
    { id: 7,  name: "Prisma", category: "database" },
    { id: 8,  name: "PostgreSQL", category: "database" },
    { id: 9,  name: "MySQL", category: "database" },
    { id: 10, name: "Supabase", category: "database" },
    // Frontend
    { id: 11, name: "React", category: "interface" },
    { id: 12, name: "JavaScript", category: "interface" },
    { id: 13, name: "Tailwind CSS", category: "interface" },
    { id: 14, name: "Zustand", category: "interface" },
    // DevOps & Tools
    { id: 15, name: "Git", category: "tools" },
    { id: 16, name: "GitHub", category: "tools" },
    { id: 17, name: "Docker", category: "tools" },
    { id: 18, name: "Vercel", category: "tools" },
    { id: 20, name: "Swagger", category: "tools" },
    { id: 21, name: "Postman", category: "tools" },
    { id: 22, name: "Render", category: "tools" },
    // Applied AI
    { id: 23, name: "Claude", category: "ai" },
    { id: 24, name: "Gemini", category: "ai" },
    { id: 25, name: "n8n", category: "ai" },
    // Learning (DAM and the Bar Costes project)
    { id: 26, name: "Java", category: "learning" },
    { id: 27, name: "Spring Boot", category: "learning" },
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
