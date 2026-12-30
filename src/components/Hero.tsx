import { useTranslation } from "react-i18next";

const Hero = () => {
    const { t, i18n } = useTranslation();
    const pills = t("hero.pills", { returnObjects: true }) as string[];

    const cvUrl = i18n.language === "es"
        ? "/CV_Nahuel_Arganaraz_ES.pdf"
        : "/CV_Nahuel_Arganaraz_EN.pdf";

    return (
        <header className="pt-32 md:pt-28">
            <p className="font-mono text-sm text-muted">
                <span className="typing">&gt; whoami</span>
            </p>

            <div className="mt-4 flex flex-col gap-8 rounded-lg border border-accent p-5 sm:p-8 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="font-mono text-2xl font-semibold leading-tight sm:text-4xl">
                        <span aria-hidden="true" className="mr-3 text-accent">✻</span>
                        {t("hero.welcome")} <span className="text-accent">{t("hero.name")}</span>
                    </h1>
                    <p className="mt-3 font-mono text-sm text-muted">{t("hero.badge")}</p>
                    <p className="mt-6 max-w-xl text-lg leading-relaxed">{t("hero.description")}</p>
                    <ul className="mt-6 flex list-none flex-wrap gap-x-6 gap-y-2 font-mono text-sm text-muted">
                        {pills.map(pill => (
                            <li key={pill}>
                                <span aria-hidden="true" className="mr-2 text-accent">●</span>
                                {pill}
                            </li>
                        ))}
                    </ul>
                </div>
                <p className="flex-shrink-0 font-mono md:text-right">
                    <span className="block text-4xl font-semibold text-accent">−3h</span>
                    <span className="mt-1 block whitespace-pre-line text-xs text-muted">{t("hero.metricLabel")}</span>
                </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 font-mono text-sm">
                <a href={cvUrl} download className="rounded bg-accent px-5 py-3 font-semibold text-bg transition-colors hover:bg-text">
                    {t("hero.downloadCv")}
                </a>
                <a href="#projects" className="rounded border border-line px-5 py-3 transition-colors hover:border-accent hover:text-accent">
                    {t("hero.cta2")}
                </a>
            </div>
        </header>
    );
};

export default Hero;
