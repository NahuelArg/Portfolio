import { FC } from "react";
import { useTranslation } from "react-i18next";
import { IProject, IProjectCopy } from "../../models/constants.model";
import OutputLine from "../terminal/OutputLine";

interface IProjectCardProps {
    project: IProject;
}

const ProjectCard: FC<IProjectCardProps> = ({ project }) => {
    const { t } = useTranslation();
    const copy = t(`projects.${project.slug}`, { returnObjects: true }) as IProjectCopy;
    const links = [
        { label: t("works.code"), href: project.source_code_link },
        { label: t("works.demo"), href: project.app_link },
        { label: t("works.video"), href: project.video_link },
    ];

    return (
        <article className="grid gap-6 lg:grid-cols-2 lg:gap-10">
            <div>
                <h3 className="font-mono text-lg font-semibold">
                    <span aria-hidden="true" className="mr-3 text-accent">●</span>
                    {copy.name}
                </h3>
                <div className="mt-3 space-y-1">
                    {copy.highlights.map(highlight => (
                        <OutputLine key={highlight}>{highlight}</OutputLine>
                    ))}
                </div>
                <p className="mt-4 leading-relaxed">{copy.description}</p>
                <p className="mt-4 font-mono text-xs leading-relaxed text-muted">
                    {project.tags.map(tag => `#${tag}`).join(" ")}
                </p>
                <div className="mt-5 flex gap-3 font-mono text-sm">
                    {links.map(({ label, href }) => href && (
                        <a
                            key={label}
                            href={href}
                            aria-label={`${label}: ${copy.name}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded border border-line px-4 py-2 text-accent transition-colors hover:border-accent"
                        >
                            {label}
                        </a>
                    ))}
                </div>
            </div>
            <img
                src={project.image.src}
                width={project.image.width}
                height={project.image.height}
                alt={copy.name}
                loading="lazy"
                className="h-auto w-full self-start rounded border border-line"
            />
        </article>
    );
};

export default ProjectCard;
