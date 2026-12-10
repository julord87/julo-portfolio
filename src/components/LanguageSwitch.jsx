import { useLocale, useT } from "../hooks/useLocale";

const LanguageSwitch = () => {
    const locale = useLocale();
    const t = useT();

    return (
        <nav aria-label={t.language} className="lang-switch">
            <a href="/" hrefLang="en" lang="en" aria-current={locale === 'en' ? 'true' : undefined}>EN</a>
            <span aria-hidden="true">/</span>
            <a href="/es" hrefLang="es" lang="es" aria-current={locale === 'es' ? 'true' : undefined}>ES</a>
        </nav>
    );
};

export default LanguageSwitch;
