import { useTranslation } from '@/hooks/useTranslation';

/**
 * NotFound Page (404)
 * Design: Modern Energy - Glassmorphic 404 page
 * - Multi-language support
 */

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -z-10"></div>

      <div className="container">
        <div className="max-w-2xl mx-auto">
          <div className="glass-effect p-12 rounded-2xl text-center">
            <h1 className="text-7xl md:text-8xl font-poppins font-bold bg-gradient-to-r from-orange-500 to-purple-600 bg-clip-text text-transparent mb-4">
              404
            </h1>

            <h2 className="text-3xl md:text-4xl font-poppins font-bold text-white mb-4">
              {t('notFound.title')}
            </h2>

            <p className="text-gray-300 mb-8 text-lg">
              {t('notFound.description')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/" className="btn-accent">
                {t('notFound.home')}
              </a>
              <a href="/#contact" className="btn-outline">
                {t('notFound.contact')}
              </a>
            </div>

            {/* Decorative Element */}
            <div className="mt-12">
              <div className="inline-block text-6xl animate-bounce">🚚</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
