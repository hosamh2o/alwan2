import { useTranslation } from '@/hooks/useTranslation';

/**
 * Contact & Footer Component
 * Design: Modern Energy - Glassmorphic footer with contact info
 * - Contact information
 * - WhatsApp floating button
 * - Social links
 * - Footer navigation
 * - Multi-language support
 */

export default function ContactFooter() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <>
      {/* Contact Section */}
      <section id="contact" className="relative py-20 md:py-32 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl -z-10"></div>

        <div className="container">
          <div className="max-w-3xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-16">
              <h2 className="section-title">{t('contact.title')}</h2>
              <p className="section-subtitle">
                {t('contact.subtitle')}
              </p>
            </div>

            {/* Contact Info Grid */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* Phone */}
              <div className="glass-effect p-8 rounded-xl text-center hover:shadow-lg hover:shadow-orange-500/50 transition-all">
                <div className="text-4xl mb-4">📞</div>
                <h3 className="text-xl font-poppins font-bold text-white mb-2">
                  {t('contact.phone')}
                </h3>
                <a
                  href="tel:0562912620"
                  className="text-orange-500 hover:text-orange-400 transition-colors text-lg font-medium"
                >
                  0562912620
                </a>
              </div>

              {/* Email */}
              <div className="glass-effect p-8 rounded-xl text-center hover:shadow-lg hover:shadow-purple-600/50 transition-all">
                <div className="text-4xl mb-4">📧</div>
                <h3 className="text-xl font-poppins font-bold text-white mb-2">
                  {t('contact.email')}
                </h3>
                <a
                  href="mailto:info@alwanlogistics.com"
                  className="text-cyan-400 hover:text-cyan-300 transition-colors text-lg font-medium"
                >
                  info@alwanlogistics.com
                </a>
              </div>

              {/* Address */}
              <div className="glass-effect p-8 rounded-xl text-center hover:shadow-lg hover:shadow-cyan-500/50 transition-all md:col-span-2">
                <div className="text-4xl mb-4">📍</div>
                <h3 className="text-xl font-poppins font-bold text-white mb-2">
                  {t('contact.address')}
                </h3>
                <p className="text-gray-300">
                  {t('contact.addressLocation')}
                </p>
                <p className="text-gray-400 text-sm mt-2">
                  {t('contact.addressStreet')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-black/50 backdrop-blur-md border-t border-white/10">
        <div className="container py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center">
                  <span className="text-white font-poppins font-bold">A</span>
                </div>
                <h3 className="text-white font-poppins font-bold">{t('footer.brand')}</h3>
              </div>
              <p className="text-gray-400 text-sm">
                {t('footer.description')}
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-poppins font-bold mb-4">{t('footer.quickLinks')}</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#home"
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {t('nav.home')}
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {t('nav.about')}
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {t('nav.services')}
                  </a>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-white font-poppins font-bold mb-4">{t('footer.services')}</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {t('services.fastDelivery')}
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {t('services.technology')}
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {t('services.support')}
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-white font-poppins font-bold mb-4">{t('footer.legal')}</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="/terms"
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {t('footer.terms')}
                  </a>
                </li>
                <li>
                  <a
                    href="/privacy"
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {t('footer.privacy')}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {t('footer.usage')}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/10 py-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-gray-400 text-sm">
                © {currentYear} {t('footer.brand')}. {t('footer.copyright')}
              </p>
              <div className="flex items-center gap-4">
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                  title="Facebook"
                >
                  f
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                  title="Twitter"
                >
                  𝕏
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                  title="Instagram"
                >
                  📷
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                  title="LinkedIn"
                >
                  in
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/0562912620"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-40 w-16 h-16 rounded-full bg-gradient-to-r from-green-400 to-green-600 flex items-center justify-center text-white shadow-lg hover:shadow-2xl hover:shadow-green-500/60 hover:scale-110 transition-all duration-300 border-2 border-white/20"
        title={t('footer.whatsapp')}
      >
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.946 1.347l-.355.214-3.671-.964.984 3.202-.214.338a9.877 9.877 0 001.516 5.394c1.487 2.386 3.83 3.853 6.529 3.853 1.71 0 3.313-.55 4.653-1.585 1.34-1.035 2.32-2.47 2.73-4.079.41-1.61.51-3.295.29-4.933-.22-1.638-.75-3.195-1.495-4.584a9.877 9.877 0 00-5.437-3.67zM2.267 23.713h.016c.77 0 1.528-.226 2.258-.67l.162-.101 5.352 1.402-.96-3.646.168-.271a11.855 11.855 0 001.816-6.47c0-6.585-5.362-11.947-11.947-11.947C5.362.016 0 5.378 0 11.963c0 3.872 1.822 7.523 4.864 9.88l.277.213 1.126 3.657z"/>
        </svg>
      </a>
    </>
  );
}
