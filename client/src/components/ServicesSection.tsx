import { useTranslation } from '@/hooks/useTranslation';

/**
 * Services Section Component
 * Design: Modern Energy - Service cards with icons and descriptions
 * - Multi-language support
 */

export default function ServicesSection() {
  const { t } = useTranslation();

  const services = [
    {
      icon: '🚚',
      titleKey: 'services.fastDelivery',
      descKey: 'services.fastDeliveryDesc',
    },
    {
      icon: '📱',
      titleKey: 'services.technology',
      descKey: 'services.technologyDesc',
    },
    {
      icon: '🎧',
      titleKey: 'services.support',
      descKey: 'services.supportDesc',
    },
    {
      icon: '🚗',
      titleKey: 'services.fleet',
      descKey: 'services.fleetDesc',
    },
  ];

  return (
    <section id="services" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl -z-10"></div>

      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="section-title">{t('services.title')}</h2>
          <p className="section-subtitle">
            {t('services.subtitle')}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {services.map((service, index) => (
            <div
              key={index}
              className="glass-effect p-8 rounded-xl hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 group text-center"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-poppins font-bold text-white mb-3">
                {t(service.titleKey)}
              </h3>
              <p className="text-gray-300 text-sm">
                {t(service.descKey)}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="glass-effect p-12 rounded-2xl text-center">
          <h3 className="text-2xl md:text-3xl font-poppins font-bold text-white mb-6">
            {t('services.title')}
          </h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            {t('services.subtitle')}
          </p>
          <a href="#contact" className="btn-accent">
            {t('hero.cta2')}
          </a>
        </div>
      </div>
    </section>
  );
}
