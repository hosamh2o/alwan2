import { useTranslation } from '@/hooks/useTranslation';

/**
 * Partners Section Component
 * Design: Modern Energy - Logo showcase with glassmorphic cards
 * - Display partner platforms
 * - Trust and credibility
 * - Multi-language support
 */

export default function PartnersSection() {
  const { t } = useTranslation();

  const partners = [
    {
      name: 'Hunger Station',
      logo: '🍔',
      descKey: 'partners.title',
    },
    {
      name: 'Mrsool',
      logo: '📦',
      descKey: 'partners.title',
    },
    {
      name: 'The Chefs',
      logo: '👨‍🍳',
      descKey: 'partners.title',
    },
    {
      name: 'Uber Eats',
      logo: '🚗',
      descKey: 'partners.title',
    },
  ];

  return (
    <section id="partners" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -z-10"></div>

      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="section-title">{t('partners.title')}</h2>
          <p className="section-subtitle">
            {t('partners.subtitle')}
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="glass-effect p-8 rounded-xl hover:shadow-lg hover:shadow-purple-600/50 transition-all duration-300 group text-center"
            >
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                {partner.logo}
              </div>
              <h3 className="text-xl font-poppins font-bold text-white mb-2">
                {partner.name}
              </h3>
              <p className="text-gray-300 text-sm">
                {t(partner.descKey)}
              </p>
            </div>
          ))}
        </div>

        {/* Trust Section */}
        <div className="glass-effect p-12 rounded-2xl text-center">
          <h3 className="text-2xl md:text-3xl font-poppins font-bold text-white mb-6">
            {t('partners.trust')}
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <p className="text-4xl font-poppins font-bold text-orange-500 mb-2">
                100K+
              </p>
              <p className="text-gray-300">
                {t('partners.deliveries')}
              </p>
            </div>
            <div>
              <p className="text-4xl font-poppins font-bold text-purple-500 mb-2">
                99.5%
              </p>
              <p className="text-gray-300">
                {t('partners.onTime')}
              </p>
            </div>
            <div>
              <p className="text-4xl font-poppins font-bold text-cyan-500 mb-2">
                4.8/5
              </p>
              <p className="text-gray-300">
                {t('partners.rating')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
