import { useTranslation } from '@/hooks/useTranslation';

/**
 * Hero Section Component
 * Design: Modern Energy - Cyberpunk Minimalism with Glassmorphism
 * - Large hero image with gradient overlay
 * - Bold typography and CTA buttons
 * - Multi-language support
 */

export default function HeroSection() {
  const { t, language } = useTranslation();

  return (
    <section
      id="home"
      className="relative min-h-screen pt-20 flex items-center overflow-hidden"
      style={{
        backgroundImage: 'url(/images/hero-delivery-network.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>

      {/* Content */}
      <div className="container relative z-10">
        <div className="max-w-2xl">
          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl font-poppins font-bold text-white mb-6 leading-tight">
            {t('hero.title')}
          </h1>

          {/* Subtitle */}
          <h2 className="text-2xl md:text-4xl font-poppins font-bold bg-gradient-to-r from-orange-500 to-purple-600 bg-clip-text text-transparent mb-6">
            {t('hero.subtitle')}
          </h2>

          {/* Description */}
          <div>
            <p
              className="text-lg text-gray-300 leading-relaxed max-w-lg"
              style={{ color: '#ffffff' }}
            >
              {t('hero.description')}
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-12">
            <a
              href="#join"
              className="btn-accent text-center"
            >
              {t('hero.cta1')}
            </a>
            <a
              href="#contact"
              className="btn-outline text-center"
            >
              {t('hero.cta2')}
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-16 max-w-lg">
            <div>
              <p className="text-3xl font-poppins font-bold text-orange-500">500+</p>
              <p className="text-gray-400 text-sm mt-2">{t('partners.deliveries')}</p>
            </div>
            <div>
              <p className="text-3xl font-poppins font-bold text-purple-500">99.5%</p>
              <p className="text-gray-400 text-sm mt-2">{t('partners.onTime')}</p>
            </div>
            <div>
              <p className="text-3xl font-poppins font-bold text-cyan-500">4.8/5</p>
              <p className="text-gray-400 text-sm mt-2">{t('partners.rating')}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl -z-0"></div>
      <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -z-0"></div>
    </section>
  );
}
