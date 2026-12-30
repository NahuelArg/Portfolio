import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import Menu from "./Menu";

const LANGUAGES = ["en", "es"] as const;

const NavBar = () => {
    const { i18n } = useTranslation();

    return (
        <nav className="fixed top-0 z-50 w-full border-b border-line bg-bg py-3">
            <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 sm:px-8">
                <Link to="/" onClick={() => window.scrollTo(0, 0)} className="font-mono text-sm font-semibold text-text">
                    <span aria-hidden="true" className="mr-2 text-accent">✻</span>
                    Nahuel Argañaraz
                </Link>
                {/* Second row on phones, inline from md up */}
                <div className="order-last w-full md:order-none md:w-auto">
                    <Menu />
                </div>
                <div className="flex gap-1 font-mono text-sm">
                    {LANGUAGES.map(lng => {
                        const isActive = i18n.language === lng;
                        return (
                            <button
                                key={lng}
                                type="button"
                                aria-pressed={isActive}
                                onClick={() => i18n.changeLanguage(lng)}
                                className={`rounded px-2 py-1 transition-colors ${isActive ? "bg-accent text-bg" : "text-muted hover:text-text"}`}
                            >
                                {lng.toUpperCase()}
                            </button>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
};

export default NavBar;
