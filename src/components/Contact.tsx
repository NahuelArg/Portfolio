import emailJs from "@emailjs/browser";
import { FormEvent, useState } from "react";
import { useTranslation } from "react-i18next";
import Input, { FieldChangeEvent } from "./Input";
import OutputLine from "./terminal/OutputLine";
import TerminalSection from "./terminal/TerminalSection";

// One value instead of several booleans: "sending and failed" can't be represented.
type SubmitState = "idle" | "sending" | "success" | "error";

const EMPTY_FORM = { name: "", email: "", message: "" };

const Contact = () => {
    const { t } = useTranslation();
    const [form, setForm] = useState(EMPTY_FORM);
    const [submitState, setSubmitState] = useState<SubmitState>("idle");
    const isSending = submitState === "sending";

    const handleChange = ({ target: { name, value } }: FieldChangeEvent) => {
        setForm(current => ({ ...current, [name]: value }));
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (isSending) return;
        setSubmitState("sending");

        const env = import.meta.env;
        try {
            // Awaited inside try: emailJs.send also throws synchronously when its keys are missing
            await emailJs.send(
                env.VITE_EMAIL_SERVICE_ID as string,
                env.VITE_EMAIL_TEMPLATE_ID as string,
                {
                    from_name: form.name,
                    to_name: env.VITE_EMAIL_TO_NAME as string,
                    from_email: form.email,
                    to_email: env.VITE_EMAIL as string,
                    message: form.message,
                },
                env.VITE_EMAIL_PUBLIC_KEY as string
            );
            setForm(EMPTY_FORM);
            setSubmitState("success");
        } catch (error) {
            console.error("Contact form failed:", error);
            setSubmitState("error");
        }
    };

    return (
        <TerminalSection id="contact" command={t("commands.contact")} note={t("contact.getintouch")} title={t("contact.title")}>
            <form onSubmit={handleSubmit} className="max-w-xl space-y-5">
                <Input name="name" label={t("contact.name")} value={form.name} autoComplete="name" onChange={handleChange} />
                <Input name="email" label={t("contact.email")} value={form.email} type="email" autoComplete="email" onChange={handleChange} />
                <Input name="message" label={t("contact.message")} value={form.message} isTextArea onChange={handleChange} />
                <button
                    type="submit"
                    disabled={isSending}
                    className="rounded bg-accent px-5 py-3 font-mono text-sm font-semibold text-bg transition-colors hover:bg-text disabled:opacity-60"
                >
                    {isSending ? t("contact.sending") : t("contact.button")}
                </button>
                {submitState === "success" && <OutputLine status="success">{t("contact.success")}</OutputLine>}
                {submitState === "error" && <OutputLine status="error">{t("contact.error")}</OutputLine>}
            </form>
        </TerminalSection>
    );
};

export default Contact;
