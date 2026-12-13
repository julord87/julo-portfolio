import SocialMediaCard from "./SocialMediaCard"
import { useLocale, useT } from "../hooks/useLocale"


const Footer = () => {
  const t = useT()
  const locale = useLocale()

  return (
    <footer className="max-w-6xl mx-auto mb-0">
        <section className="spikes-footer border-gray-300 lg:p-3 max-w-6xl mx-auto"></section>
        <div className="footer mx-auto max-w-6xl h-64 rounded-b-2xl mb-0">
            <div className="text-3xl p-4 pt-10">
                <SocialMediaCard />
            </div>

            <div className="max-w-6xl mx-auto pb-10">
                <p className="footer-text text-center text-neutral-600">Copyright {'>'} Julian Martinez {new Date().getFullYear()}</p>
                <p className="footer-text text-center text-neutral-600 mt-2"><a className="privacy-link" href={locale === 'es' ? '/privacy#es' : '/privacy'}>{t.privacy}</a></p>
            </div>
        </div>
    </footer>

  )
}

export default Footer;