import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";
import { useT } from "../hooks/useLocale";

// Claro por defecto (data-theme="light" en index.html); el script inline aplica el oscuro si estaba guardado
const ThemeToggle = () => {
    const t = useT();
    const [theme, setTheme] = useState('light');

    useEffect(() => {
        setTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
    }, []);

    const toggle = () => {
        const next = theme === 'light' ? 'dark' : 'light';
        if (next === 'light') {
            document.documentElement.dataset.theme = 'light';
        } else {
            delete document.documentElement.dataset.theme;
        }
        try { localStorage.setItem('theme', next) } catch { /* storage no disponible */ }
        setTheme(next);
    };

    const label = theme === 'light' ? t.switchToDark : t.switchToLight;

    return (
        <button type="button" className="icon-btn" onClick={toggle} aria-label={label} title={label}>
            {theme === 'light' ? <MoonIcon className="h-5 w-5" /> : <SunIcon className="h-5 w-5" />}
        </button>
    );
};

export default ThemeToggle;
