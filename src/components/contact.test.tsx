import emailJs from "@emailjs/browser";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import i18n from "../i18n";
import Contact from "./Contact";

vi.mock("@emailjs/browser", () => ({ default: { send: vi.fn() } }));
const send = vi.mocked(emailJs.send);

beforeEach(async () => {
    send.mockReset();
    await act(async () => { await i18n.changeLanguage("es"); });
});

const fillAndSubmit = async () => {
    await userEvent.type(screen.getByLabelText("Tu nombre"), "Ada");
    await userEvent.type(screen.getByLabelText("Tu correo electrónico"), "ada@example.com");
    await userEvent.type(screen.getByLabelText("Tu mensaje"), "Hola");
    await userEvent.click(screen.getByRole("button", { name: "Enviar" }));
};

describe("Contact", () => {
    it("confirms a sent message and clears the form", async () => {
        send.mockResolvedValue({ status: 200, text: "OK" });
        render(<Contact />);
        await fillAndSubmit();

        expect(await screen.findByRole("status")).toHaveTextContent("Gracias. Te responderé lo antes posible.");
        expect(send.mock.calls[0][2]).toMatchObject({ from_name: "Ada", from_email: "ada@example.com", message: "Hola" });
        expect(screen.getByLabelText("Tu mensaje")).toHaveValue("");
    });

    it("reports a failure and keeps what the visitor wrote", async () => {
        send.mockRejectedValue(new Error("network"));
        render(<Contact />);
        await fillAndSubmit();

        expect(await screen.findByRole("alert")).toHaveTextContent("No se pudo enviar. Inténtalo de nuevo.");
        expect(screen.getByLabelText("Tu mensaje")).toHaveValue("Hola");
    });

    it("handles EmailJS throwing synchronously and logs the cause", async () => {
        const log = vi.spyOn(console, "error").mockImplementation(() => undefined);
        const cause = "The public key is required";
        send.mockImplementation(() => { throw cause; });
        render(<Contact />);
        await fillAndSubmit();

        expect(await screen.findByRole("alert")).toBeInTheDocument();
        expect(log).toHaveBeenCalledWith("Contact form failed:", cause);
        log.mockRestore();
    });

    it("ignores a second submit while the first is in flight", async () => {
        send.mockReturnValue(new Promise(() => undefined));
        render(<Contact />);
        await fillAndSubmit();

        const button = screen.getByRole("button", { name: "Enviando..." });
        expect(button).toBeDisabled();
        await userEvent.click(button);
        expect(send).toHaveBeenCalledTimes(1);
    });

    it("requires every field", () => {
        render(<Contact />);
        for (const label of ["Tu nombre", "Tu correo electrónico", "Tu mensaje"]) {
            expect(screen.getByLabelText(label)).toBeRequired();
        }
    });
});
