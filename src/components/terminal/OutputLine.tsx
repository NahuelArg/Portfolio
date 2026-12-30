import { FC, ReactNode } from "react";

type OutputStatus = "info" | "success" | "error";

interface IOutputLineProps {
    children: ReactNode;
    status?: OutputStatus;
}

const statusStyle: Record<OutputStatus, string> = {
    info: "text-text",
    success: "text-accent",
    error: "text-danger",
};

const statusRole: Record<OutputStatus, "status" | "alert" | undefined> = {
    info: undefined,
    success: "status",
    error: "alert",
};

/** One line of command output, hanging from the `⎿` connector. */
const OutputLine: FC<IOutputLineProps> = ({ children, status = "info" }) => (
    <div role={statusRole[status]} className={`flex gap-3 font-mono text-sm leading-relaxed ${statusStyle[status]}`}>
        <span aria-hidden="true" className="flex-shrink-0 text-muted">⎿</span>
        <span className="min-w-0">{children}</span>
    </div>
);

export default OutputLine;
