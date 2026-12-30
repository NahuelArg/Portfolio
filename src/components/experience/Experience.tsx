import { useTranslation } from "react-i18next";
import { experiences } from "../../constants";
import TerminalSection from "../terminal/TerminalSection";
import ExperienceCard from "./ExperienceCard";

const Experience = () => {
    const { t } = useTranslation();
    return (
        <TerminalSection
            id="work"
            command={t("commands.work")}
            note={t("experienceSection.introduction")}
            title={t("experienceSection.overview")}
        >
            <div className="space-y-10">
                {experiences.map(experience => (
                    <ExperienceCard key={experience.slug} experience={experience} />
                ))}
            </div>
        </TerminalSection>
    );
};

export default Experience;
