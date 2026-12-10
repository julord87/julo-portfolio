import { createContext } from 'react';

export const LocaleContext = createContext('en')

export const LocaleProvider = ({ locale, children }) => (
    <LocaleContext.Provider value={locale}>
        {children}
    </LocaleContext.Provider>
)
