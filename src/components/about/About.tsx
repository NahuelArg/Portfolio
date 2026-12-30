import { useTranslation } from "react-i18next";
import { technologies } from "../../constants";
import OutputLine from "../terminal/OutputLine";
import TerminalSection from "../terminal/TerminalSection";

const CATEGORIES = ["Backend · Core", "Database & ORM", "Frontend", "DevOps & Tools", "Applied AI", "Learning"];

const About = () => {
    const { t } = useTranslation();
    return (
        <TerminalSection id="about" command={t("commands.about")} note={t("about.introduction")} title={t("about.overview")}>
            <p className="max-w-3xl leading-relaxed">{t("about.description")}</p>
            <p className="mt-6 max-w-3xl leading-relaxed">
                <span className="mr-2 font-mono text-sm text-accent">{t("about.languagesLabel")}</span>
                {t("about.languages")}{" "}
                <a
                    href="https://cert.efset.org/en/GvvoUw"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent underline underline-offset-4 hover:text-text"
                >
                    {t("about.certLink")}
                </a>
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
                {CATEGORIES.map(category => (
                    <div key={category}>
                        <h3 className="font-mono font-semibold">
                            <span aria-hidden="true" className="mr-3 text-accent">●</span>
                            <span>{category}</span>
                        </h3>
                        <div className="mt-2">
                            <OutputLine>
                                {technologies.filter(tech => tech.category === category).map(tech => tech.name).join(" · ")}
                            </OutputLine>
                        </div>
                    </div>
                ))}
            </div>
        </TerminalSection>
    );
};

export default About;
