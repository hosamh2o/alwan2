import { useTranslation } from '@/hooks/useTranslation';

/**
 * About Section Component
 * Design: Modern Energy - Grid layout with glassmorphic cards
 * - Company story and mission
 * - Key values and achievements
 * - Multi-language support
 */

export default function AboutSection() {
  const { t } = useTranslation();

  const values = [
    {
      icon: '⚡',
      titleKey: 'about.speed',
      descKey: 'about.speedDesc',
    },
    {
      icon: '🛡️',
      titleKey: 'about.reliability',
      descKey: 'about.reliabilityDesc',
    },
    {
      icon: '🌟',
      titleKey: 'about.quality',
      descKey: 'about.qualityDesc',
    },
    {
      icon: '🤝',
      titleKey: 'about.partnership',
      descKey: 'about.partnershipDesc',
    },
  ];

  return (
    <section id="about" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -z-10"></div>

      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="section-title">{t('about.title')}</h2>
          <p className="section-subtitle">
            {t('about.subtitle')}
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          {/* Left - Content */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-poppins font-bold text-white mb-4">
                {t('about.vision')}
              </h3>
              <p className="text-gray-300 leading-relaxed">
                {t('about.visionText')}
              </p>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-poppins font-bold text-white mb-4">
                {t('about.mission')}
              </h3>
              <p className="text-gray-300 leading-relaxed">
                {t('about.missionText')}
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 pt-8">
              <div className="glass-effect p-6 rounded-lg">
                <p className="text-3xl font-poppins font-bold text-orange-500">2020</p>
                <p className="text-sm text-gray-300 mt-2">{t('about.title')}</p>
              </div>
              <div className="glass-effect p-6 rounded-lg">
                <p className="text-3xl font-poppins font-bold text-purple-500">3+</p>
                <p className="text-sm text-gray-300 mt-2">{t('about.subtitle')}</p>
              </div>
            </div>
          </div>

          {/* Right - Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-orange-500/20 rounded-2xl blur-2xl"></div>
            <img
              src="/images/delivery-fleet.png"
              alt="Alwan Logistics Fleet"
              className="relative w-full rounded-2xl shadow-2xl"
            />
          </div>
        </div>

        {/* Values Grid */}
        <div className="mt-20">
          <h3 className="text-3xl md:text-4xl font-poppins font-bold text-white text-center mb-12">
            {t('about.values')}
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="glass-effect p-8 rounded-xl hover:shadow-lg hover:shadow-purple-600/50 transition-all duration-300 hover:scale-105 group"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                  {value.icon}
                </div>
                <h4 className="text-xl font-poppins font-bold text-white mb-3">
                  {t(value.titleKey)}
                </h4>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {t(value.descKey)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
