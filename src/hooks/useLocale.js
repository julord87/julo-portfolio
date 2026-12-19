import { useContext, useMemo } from "react";
import { LocaleContext } from "../context/LocaleContext";
import * as db from "../data/db";
import { esOverrides } from "../data/db.es";
import { strings } from "../data/strings";

export const useLocale = () => useContext(LocaleContext)

export const useT = () => strings[useLocale()] ?? strings.en

const localize = (collection, name, locale) => {
    if (locale !== 'es') return collection
    const overrides = esOverrides[name] ?? {}
    return collection.map((item) => ({ ...item, ...overrides[item.id] }))
}

export const useData = () => {
    const locale = useLocale()
    return useMemo(() => ({
        areaDb: localize(db.areaDb, 'areaDb', locale),
        devWorksDb: localize(db.devWorksDb, 'devWorksDb', locale),
        techWorksDb: localize(db.techWorksDb, 'techWorksDb', locale),
        musicWorksDb: db.musicWorksDb,
        quotesDb: localize(db.quotesDb, 'quotesDb', locale),
        techDesignDb: localize(db.techDesignDb, 'techDesignDb', locale),
    }), [locale])
}
