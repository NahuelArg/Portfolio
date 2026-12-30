import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import i18n from "../i18n";
import Hero from "./Hero";
import NavBar from "./NavBar";

const renderHeader = () => render(<MemoryRouter><NavBar /><Hero /></MemoryRouter>);

beforeEach(async () => {
    await act(async () => { await i18n.changeLanguage("en"); });
});

describe("header", () => {
    it("links the four commands to their sections, projects first", () => {
        renderHeader();
        const hrefs = within(screen.getByRole("list", { name: /sections/i }))
            .getAllByRole("link").map(a => a.getAttribute("href"));
        expect(hrefs).toEqual(["#projects", "#work", "#about", "#contact"]);
    });

    it("switches commands, CV and document language to Spanish", async () => {
        renderHeader();
        expect(document.documentElement.lang).toBe("en");
        await userEvent.click(screen.getByRole("button", { name: "ES" }));

        expect(screen.getByRole("link", { name: "/proyectos" })).toBeInTheDocument();
        expect(document.documentElement.lang).toBe("es");
        expect(screen.getByRole("link", { name: "Descargar CV" }))
            .toHaveAttribute("href", "/CV_Nahuel_Arganaraz_ES.pdf");
        expect(screen.getByRole("button", { name: "ES" })).toHaveAttribute("aria-pressed", "true");
        expect(screen.getByRole("button", { name: "EN" })).toHaveAttribute("aria-pressed", "false");
    });

    it("shows the full name in the main heading", () => {
        renderHeader();
        expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Nahuel Argañaraz");
    });
});
