import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { expect, it } from "vitest";
import App from "./App";

it("orders the sections projects, work, about, contact inside main", () => {
    render(<MemoryRouter><App /></MemoryRouter>);
    const ids = within(screen.getByRole("main")).getAllByRole("region").map(section => section.id);
    expect(ids).toEqual(["projects", "work", "about", "contact"]);
});
