import { useEffect, useState } from "react";

const read = () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

// Sigue data-theme de <html>; arranca en 'light' (tema por defecto) para coincidir con el HTML prerenderizado
export const useTheme = () => {
    const [theme, setTheme] = useState('light');

    useEffect(() => {
        setTheme(read());
        const observer = new MutationObserver(() => setTheme(read()));
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
        return () => observer.disconnect();
    }, []);

    return theme;
};
