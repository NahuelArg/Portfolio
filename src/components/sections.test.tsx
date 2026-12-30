import { act, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import i18n from "../i18n";
import About from "./about/About";
import Experience from "./experience/Experience";
import Works from "./works/Works";

beforeEach(async () => {
    await act(async () => { await i18n.changeLanguage("es"); });
});

describe("Works", () => {
    it("leads with Shift Management and shows its evidence", () => {
        render(<Works />);
        const region = screen.getByRole("region", { name: "Proyectos" });
        const names = within(region).getAllByRole("heading", { level: 3 }).map(h => h.textContent);
        expect(names).toEqual([
            "●Sistema de Gestión de Turnos",
            "●Bar Costes",
            "●Chat con LLM para analizar la reputación de hoteles",
            "●Cash Register MVP",
        ]);
        expect(region).toHaveTextContent("Aplicación multiempresa · 3 roles · JWT");
        expect(region).toHaveTextContent("✓ Integración continua con GitHub Actions");
    });

    it.each([
        ["Sistema de Gestión de Turnos", "https://github.com/NahuelArg/shift-management", "https://shift-management-livid.vercel.app"],
        ["Cash Register MVP", "https://github.com/NahuelArg/cash-register-mvp", "https://cash-register-mvp.vercel.app"],
    ])("links %s to its code and demo", (name, code, demo) => {
        render(<Works />);
        const codeLink = screen.getByRole("link", { name: `código: ${name}` });
        const demoLink = screen.getByRole("link", { name: `aplicación: ${name}` });
        expect(codeLink).toHaveAttribute("href", code);
        expect(demoLink).toHaveAttribute("href", demo);
        for (const link of [codeLink, demoLink]) expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });
});

describe("Works without a live demo", () => {
    it("offers only the code for Bar Costes and a video for the hotel chat", () => {
        render(<Works />);
        const hotel = "Chat con LLM para analizar la reputación de hoteles";
        expect(screen.getByRole("link", { name: "código: Bar Costes" }))
            .toHaveAttribute("href", "https://github.com/NahuelArg/bar-costes");
        expect(screen.queryByRole("link", { name: "aplicación: Bar Costes" })).toBeNull();
        expect(screen.getByRole("link", { name: `vídeo: ${hotel}` }))
            .toHaveAttribute("href", "https://github.com/NahuelArg/agent_conversational/blob/main/demo-agente-hoteles.mp4");
        expect(screen.queryByRole("link", { name: `aplicación: ${hotel}` })).toBeNull();
    });
});

describe("Experience", () => {
    it("lists every job with the headline metric", () => {
        render(<Experience />);
        expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(3);
        for (const name of [
            "Desarrollador Backend (prácticas)",
            "Asistente de enseñanza",
            "Hostelería y atención al cliente",
        ]) expect(screen.getByRole("heading", { level: 3, name })).toBeInTheDocument();
        expect(screen.getByText("−3h")).toBeInTheDocument();
    });
});

describe("About", () => {
    it("groups the stack and links the English certificate", () => {
        render(<About />);
        for (const category of ["Servidor", "Bases de datos", "Interfaz", "Herramientas y despliegue", "IA aplicada", "En aprendizaje"]) {
            expect(screen.getByText(category)).toBeInTheDocument();
        }
        expect(screen.getByText("Claude · Gemini · n8n")).toBeInTheDocument();
        expect(screen.getByText("Java · Spring Boot")).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Ver certificado" }))
            .toHaveAttribute("href", "https://cert.efset.org/en/GvvoUw");
    });
});
