import { useState } from 'react';
import { Loader2, CheckCircle } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';

/**
 * Join Section Component
 * Design: Modern Energy - Form with glassmorphic design
 * - Quick registration form for riders
 * - Form validation and submission
 * - Success feedback
 * - Multi-language support
 */

export default function JoinSection() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    experience: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate form submission
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      setFormData({ name: '', phone: '', email: '', experience: '' });

      // Reset success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="join" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -z-10"></div>

      <div className="container">
        <div className="max-w-2xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="section-title">{t('join.title')}</h2>
            <p className="section-subtitle">
              {t('join.subtitle')}
            </p>
          </div>

          {/* Form Container */}
          <div className="glass-effect p-8 md:p-12 rounded-2xl">
            {isSuccess ? (
              <div className="text-center py-12">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-poppins font-bold text-white mb-2">
                  {t('join.success.title')}
                </h3>
                <p className="text-gray-300 mb-6">
                  {t('join.success.message')}
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="btn-accent"
                >
                  {t('join.success.submitAnother')}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div>
                  <label className="block text-white font-medium mb-2">
                    {t('join.form.fullName')}
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t('join.form.fullNamePlaceholder')}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:shadow-lg focus:shadow-orange-500/50 transition-all"
                  />
                </div>

                {/* Phone Field */}
                <div>
                  <label className="block text-white font-medium mb-2">
                    {t('join.form.phone')}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={t('join.form.phonePlaceholder')}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:shadow-lg focus:shadow-orange-500/50 transition-all"
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label className="block text-white font-medium mb-2">
                    {t('join.form.email')}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t('join.form.emailPlaceholder')}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:shadow-lg focus:shadow-orange-500/50 transition-all"
                  />
                </div>

                {/* Experience Field */}
                <div>
                  <label className="block text-white font-medium mb-2">
                    {t('join.form.experience')}
                  </label>
                  <select
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/20 text-white focus:outline-none focus:border-orange-500 focus:shadow-lg focus:shadow-orange-500/50 transition-all"
                  >
                    <option value="">{t('join.form.selectExperience')}</option>
                    <option value="beginner">{t('join.form.beginner')}</option>
                    <option value="intermediate">{t('join.form.intermediate')}</option>
                    <option value="experienced">{t('join.form.experienced')}</option>
                  </select>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full btn-accent flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      {t('join.form.processing')}
                    </>
                  ) : (
                    t('join.form.submit')
                  )}
                </button>

                {/* Terms */}
                <p className="text-center text-gray-400 text-sm">
                  {t('join.form.terms')}
                  <a href="#" className="text-orange-500 hover:text-orange-400 ml-1">
                    {t('join.form.termsLink')}
                  </a>
                </p>
              </form>
            )}
          </div>

          {/* Benefits */}
          <div className="grid md:grid-cols-3 gap-6 mt-16">
            <div className="glass-effect p-6 rounded-lg text-center">
              <div className="text-4xl mb-3">💰</div>
              <h4 className="font-poppins font-bold text-white mb-2">{t('join.benefits.income')}</h4>
              <p className="text-gray-300 text-sm">
                {t('join.benefits.incomeDesc')}
              </p>
            </div>
            <div className="glass-effect p-6 rounded-lg text-center">
              <div className="text-4xl mb-3">🛡️</div>
              <h4 className="font-poppins font-bold text-white mb-2">{t('join.benefits.insurance')}</h4>
              <p className="text-gray-300 text-sm">
                {t('join.benefits.insuranceDesc')}
              </p>
            </div>
            <div className="glass-effect p-6 rounded-lg text-center">
              <div className="text-4xl mb-3">📱</div>
              <h4 className="font-poppins font-bold text-white mb-2">{t('join.benefits.app')}</h4>
              <p className="text-gray-300 text-sm">
                {t('join.benefits.appDesc')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
