import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, GraduationCap } from 'lucide-react';
import { translations } from '../data/translations';
import { useSchoolSettings } from '../contexts/SettingsContext';

export default function Navbar({ lang, setLang }) {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { settings } = useSchoolSettings();

  const schoolName = settings?.school_name || 'SD Negeri 2 Duren';
  const logoUrl = settings?.logo_url;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { nameKey: 'about', href: '#about' },
    { nameKey: 'classes', href: '#classes' },
    { nameKey: 'programs', href: '#programs' },
    { nameKey: 'facilities', href: '#facilities' },
    { nameKey: 'activities', href: '#activities' },
    { nameKey: 'news', href: '#news' },
    { nameKey: 'contact', href: '#contact' },
  ];

  const t = translations[lang].nav;

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getSplitName = () => {
    const parts = schoolName.split(' ');
    if (parts.length <= 2) {
      return (
        <>
          {parts[0]} <span className="text-primary-600">{parts[1] || ''}</span>
        </>
      );
    }
    return (
      <>
        {parts.slice(0, 2).join(' ')}{' '}
        <span className="text-primary-600">{parts.slice(2).join(' ')}</span>
      </>
    );
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2 group">
            {logoUrl ? (
              <img src={logoUrl} alt="Logo" className="h-10 w-10 object-contain rounded-lg shadow-sm" />
            ) : (
              <div className="p-2 bg-primary-100 text-primary-600 rounded-xl group-hover:bg-primary-600 group-hover:text-white transition-all duration-300 shadow-md shadow-primary-200">
                <GraduationCap className="h-6 w-6" />
              </div>
            )}
            <span className="font-extrabold text-lg sm:text-xl text-slate-800 tracking-tight group-hover:text-primary-600 transition-colors">
              {getSplitName()}
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="font-semibold text-slate-600 hover:text-primary-600 transition-colors py-2 text-sm lg:text-base relative group"
              >
                {t[item.nameKey]}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Right actions (Lang & CTA) */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Lang switcher */}
            <div className="flex items-center bg-slate-100 hover:bg-slate-200/80 rounded-full p-1 transition-colors border border-slate-200">
              <button
                onClick={() => setLang('id')}
                className={`px-3 py-1 text-xs font-bold rounded-full transition-all ${lang === 'id' ? 'bg-primary-600 text-white shadow-md' : 'text-slate-600 hover:text-slate-800'}`}
              >
                ID
              </button>
              <button
                onClick={() => setLang('en')}
                className={`px-3 py-1 text-xs font-bold rounded-full transition-all ${lang === 'en' ? 'bg-primary-600 text-white shadow-md' : 'text-slate-600 hover:text-slate-800'}`}
              >
                EN
              </button>
            </div>

            {/* PPDB CTA */}
            <a
              href="#ppdb"
              onClick={(e) => handleNavClick(e, '#ppdb')}
              className="px-5 py-2.5 bg-accent-500 hover:bg-accent-600 text-slate-900 font-bold rounded-full shadow-md shadow-accent-500/10 hover:shadow-lg hover:shadow-accent-500/20 transform hover:-translate-y-0.5 active:translate-y-0 text-sm transition-all"
            >
              {t.cta}
            </a>
          </div>

          {/* Mobile toggle */}
          <div className="flex items-center space-x-3 md:hidden">
            {/* Lang switcher for mobile */}
            <button
              onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
              className="flex items-center space-x-1 p-2 text-slate-600 hover:text-primary-600 rounded-lg hover:bg-slate-100 font-bold text-xs"
            >
              <Globe className="h-4 w-4" />
              <span>{lang.toUpperCase()}</span>
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-600 hover:text-primary-600 rounded-lg hover:bg-slate-100 transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden fixed top-[60px] left-0 w-full h-[calc(100vh-60px)] bg-white/95 backdrop-blur-md z-40 transition-all duration-300 border-t border-slate-200/80 flex flex-col justify-between py-8 px-6 ${isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full pointer-events-none'
          }`}
      >
        <div className="flex flex-col space-y-5">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-lg font-semibold text-slate-700 hover:text-primary-600 py-2 border-b border-slate-100 transition-colors"
            >
              {t[item.nameKey]}
            </a>
          ))}
        </div>

        <div className="flex flex-col space-y-4">
          <div className="flex justify-between items-center border-t pt-5">
            <span className="text-slate-500 font-medium flex items-center gap-2">
              <Globe className="h-4 w-4 text-primary-600" />
              Switch Language
            </span>
            <div className="flex bg-slate-100 rounded-full p-1 border">
              <button
                onClick={() => setLang('id')}
                className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all ${lang === 'id' ? 'bg-primary-600 text-white' : 'text-slate-600'}`}
              >
                Indonesia
              </button>
              <button
                onClick={() => setLang('en')}
                className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all ${lang === 'en' ? 'bg-primary-600 text-white' : 'text-slate-600'}`}
              >
                English
              </button>
            </div>
          </div>

          <a
            href="#ppdb"
            onClick={(e) => handleNavClick(e, '#ppdb')}
            className="w-full text-center py-3 bg-accent-500 hover:bg-accent-600 text-slate-900 font-bold rounded-full shadow-md shadow-accent-500/10 hover:shadow-lg transition-all"
          >
            {t.cta}
          </a>
        </div>
      </div>
    </nav>
  );
}
