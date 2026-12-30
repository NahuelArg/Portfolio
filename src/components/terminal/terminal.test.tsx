import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import OutputLine from "./OutputLine";
import TerminalSection from "./TerminalSection";

describe("TerminalSection", () => {
    it("exposes a named region with its anchor and command", () => {
        render(
            <TerminalSection id="projects" command="/proyectos" note="Mis proyectos" title="Proyectos">
                <p>contenido</p>
            </TerminalSection>
        );
        const region = screen.getByRole("region", { name: "Proyectos" });
        expect(region).toHaveAttribute("id", "projects");
        expect(region).toHaveTextContent("/proyectos# Mis proyectos");
        expect(region).toHaveTextContent("contenido");
    });
});

describe("OutputLine", () => {
    it("announces errors and successes, and stays silent for plain output", () => {
        const { rerender } = render(<OutputLine status="error">fallo</OutputLine>);
        expect(screen.getByRole("alert")).toHaveTextContent("fallo");

        rerender(<OutputLine status="success">hecho</OutputLine>);
        expect(screen.getByRole("status")).toHaveTextContent("hecho");

        rerender(<OutputLine>info</OutputLine>);
        expect(screen.queryByRole("status")).toBeNull();
        expect(screen.queryByRole("alert")).toBeNull();
    });
});
