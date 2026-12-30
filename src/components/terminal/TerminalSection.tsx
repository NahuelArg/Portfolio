import { FC, ReactNode } from "react";

interface ITerminalSectionProps {
    id: string;
    command: string;
    title: string;
    children: ReactNode;
}

/** A page section drawn as a prompt (`> /command`) followed by its output. */
const TerminalSection: FC<ITerminalSectionProps> = ({ id, command, title, children }) => {
    const headingId = `${id}-title`;
    return (
        <section id={id} aria-labelledby={headingId} className="scroll-mt-28 pt-20">
            <p className="rounded bg-surface px-4 py-2 font-mono text-sm text-muted">
                <span aria-hidden="true" className="mr-2 text-accent">&gt;</span>
                {command}
            </p>
            <h2 id={headingId} className="mt-6 font-mono text-2xl font-semibold text-text sm:text-3xl">
                {title}
            </h2>
            <div className="mt-6">{children}</div>
        </section>
    );
};

export default TerminalSection;
