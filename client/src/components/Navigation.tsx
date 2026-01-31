import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import LanguageSwitcher from './LanguageSwitcher';

/**
 * Navigation Component
 * Design: Modern Energy - Glassmorphic navbar with gradient accents
 * - Dark navy background with glass effect
 * - Smooth transitions and hover effects
 * - Mobile-responsive with hamburger menu
 * - Multi-language support
 */

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation();

  const navItems = [
    { label: t('nav.home'), href: '#home' },
    { label: t('nav.about'), href: '#about' },
    { label: t('nav.services'), href: '#services' },
    { label: t('nav.partners'), href: '#partners' },
    { label: t('nav.join'), href: '#join' },
    { label: t('nav.contact'), href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-effect-dark border-b border-white/10 backdrop-blur-xl">
      <div className="container flex items-center justify-between h-20">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center">
            <span className="text-white font-poppins font-bold text-lg">A</span>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-white font-poppins font-bold text-xl">ألوان</h1>
            <p className="text-cyan-400 text-xs font-medium">للوجيستك</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-gray-300 hover:text-white transition-colors duration-300 font-medium text-sm relative group"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-blue-600 group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
          <LanguageSwitcher />
        </div>

        {/* CTA Button - Desktop */}
        <a
          href="#contact"
          className="hidden md:block px-6 py-2 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 text-white font-medium hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300"
        >
          {t('hero.cta2')}
        </a>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-3">
          <LanguageSwitcher />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            {isOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-black/50 backdrop-blur-xl border-t border-white/10">
          <div className="container py-4 space-y-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="block px-4 py-2 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 text-white font-medium text-center hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300"
              onClick={() => setIsOpen(false)}
            >
              {t('hero.cta2')}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
