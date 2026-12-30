import { useTranslation } from "react-i18next";
import { navLinks } from "../constants";

const Menu = () => {
    const { t } = useTranslation();
    return (
        <ul aria-label={t("nav.label")} className="flex list-none flex-wrap gap-x-3 gap-y-1 font-mono text-xs sm:gap-x-6 sm:text-sm">
            {navLinks.map(({ id }) => (
                <li key={id}>
                    <a href={`#${id}`} className="inline-block py-1 text-muted transition-colors hover:text-accent">
                        {t(`commands.${id}`)}
                    </a>
                </li>
            ))}
        </ul>
    );
};

export default Menu;
