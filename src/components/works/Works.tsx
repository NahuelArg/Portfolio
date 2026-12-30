import { useTranslation } from "react-i18next";
import { projects } from "../../constants";
import TerminalSection from "../terminal/TerminalSection";
import ProjectCard from "./ProjectCard";

const Works = () => {
    const { t } = useTranslation();
    return (
        <TerminalSection id="projects" command={t("commands.projects")} note={t("works.mywork")} title={t("works.projects")}>
            <p className="max-w-3xl leading-relaxed">{t("works.description")}</p>
            <div className="mt-10 space-y-14">
                {projects.map(project => (
                    <ProjectCard key={project.slug} project={project} />
                ))}
            </div>
        </TerminalSection>
    );
};

export default Works;
