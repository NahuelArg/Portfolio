import { FC } from "react";
import { useTranslation } from "react-i18next";
import { IExperience, IExperienceCopy } from "../../models/constants.model";
import OutputLine from "../terminal/OutputLine";

interface IExperienceCardProps {
    experience: IExperience;
}

const ExperienceCard: FC<IExperienceCardProps> = ({ experience }) => {
    const { t } = useTranslation();
    const copy = t(`experiences.${experience.slug}`, { returnObjects: true }) as IExperienceCopy;

    return (
        <article>
            <h3 className="font-mono text-lg font-semibold">
                <span aria-hidden="true" className="mr-3 text-accent">●</span>
                {copy.title}
            </h3>
            <div className="mt-2 space-y-1">
                <OutputLine>{copy.company_name}</OutputLine>
                <OutputLine><span className="text-muted">{copy.date}</span></OutputLine>
                {experience.metric && (
                    <OutputLine>
                        <span className="font-semibold text-accent">{experience.metric}</span> {copy.metricLabel}
                    </OutputLine>
                )}
            </div>
            <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 leading-relaxed marker:text-muted">
                {copy.points.map(point => <li key={point}>{point}</li>)}
            </ul>
        </article>
    );
};

export default ExperienceCard;
