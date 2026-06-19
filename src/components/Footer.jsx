import React from 'react';
import { translations } from '../data/translations';
import { useSchoolSettings } from '../contexts/SettingsContext';
import { Phone, Mail, MapPin, GraduationCap } from 'lucide-react';

export default function Footer({ lang }) {
  const t = translations[lang].footer;
  const { settings } = useSchoolSettings();

  const schoolName = settings?.school_name || 'SD Negeri 2 Duren';
  const logoUrl = settings?.logo_url;
  const phone = settings?.phone || '0822-1234-4321';
  const email = settings?.email || 'info@sdnegeri.sch.id';
  const address = settings?.address || 'Jl. Pendidikan No. 123, Jakarta Selatan, Indonesia';
  const mapsUrl = settings?.google_maps_url || 'https://maps.app.goo.gl/xS2uj1mcHdEYXkoH9';
  const instagramUrl = settings?.instagram_url || '#';
  const facebookUrl = settings?.facebook_url || '#';
  const youtubeUrl = settings?.youtube_url || '#';
  const footerText = settings?.footer_text || t.desc;

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const element = document.querySelector(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  const getSplitName = () => {
    const parts = schoolName.split(' ');
    if (parts.length <= 2) {
      return (
        <>
          {parts[0]} <span className="text-primary-400">{parts[1] || ''}</span>
        </>
      );
    }
    return (
      <>
        {parts.slice(0, 2).join(' ')}{' '}
        <span className="text-primary-400">{parts.slice(2).join(' ')}</span>
      </>
    );
  };

  return (
    <footer id="contact" className="bg-slate-900 text-slate-400 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-slate-800">
          {/* Column 1: Brand */}
          <div className="flex flex-col space-y-4">
            <div className="flex items-center space-x-2">
              {logoUrl ? (
                <img src={logoUrl} alt="Logo" className="h-10 w-10 object-contain rounded-lg shadow-sm" />
              ) : (
                <div className="p-2 bg-primary-600 text-white rounded-xl">
                  <GraduationCap className="h-6 w-6" />
                </div>
              )}
              <span className="font-extrabold text-xl text-white tracking-tight">
                {getSplitName()}
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">{footerText}</p>
            <div className="flex space-x-3 pt-2">
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="p-2.5 bg-slate-800 hover:bg-primary-600 hover:text-white text-slate-400 rounded-xl transition-all" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </a>
              <a href={facebookUrl} target="_blank" rel="noopener noreferrer" className="p-2.5 bg-slate-800 hover:bg-primary-600 hover:text-white text-slate-400 rounded-xl transition-all" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a href={youtubeUrl} target="_blank" rel="noopener noreferrer" className="p-2.5 bg-slate-800 hover:bg-primary-600 hover:text-white text-slate-400 rounded-xl transition-all" aria-label="YouTube">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/><polygon points="10 15 15 12 10 9"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col space-y-4">
            <h3 className="font-extrabold text-white text-base tracking-wider uppercase border-b border-slate-800 pb-2">{t.quickLinks}</h3>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#about" onClick={(e) => handleScrollTo(e, '#about')} className="hover:text-primary-400 transition-colors">{translations[lang].nav.about}</a></li>
              <li><a href="#programs" onClick={(e) => handleScrollTo(e, '#programs')} className="hover:text-primary-400 transition-colors">{translations[lang].nav.programs}</a></li>
              <li><a href="#facilities" onClick={(e) => handleScrollTo(e, '#facilities')} className="hover:text-primary-400 transition-colors">{translations[lang].nav.facilities}</a></li>
              <li><a href="#ppdb" onClick={(e) => handleScrollTo(e, '#ppdb')} className="hover:text-primary-400 transition-colors font-bold text-accent-400">{translations[lang].nav.cta}</a></li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="flex flex-col space-y-4">
            <h3 className="font-extrabold text-white text-base tracking-wider uppercase border-b border-slate-800 pb-2">{t.contact}</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary-500 flex-shrink-0" />
                <a href={`tel:${phone.replace(/\D/g, '')}`} className="hover:text-white transition-colors">{phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary-500 flex-shrink-0" />
                <a href={`mailto:${email}`} className="hover:text-white transition-colors">{email}</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Location */}
          <div className="flex flex-col space-y-4">
            <h3 className="font-extrabold text-white text-base tracking-wider uppercase border-b border-slate-800 pb-2">{t.location}</h3>
            <div className="flex gap-3 text-sm leading-relaxed">
              <MapPin className="h-5 w-5 text-primary-500 flex-shrink-0 mt-0.5" />
              <p>{address}</p>
            </div>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer"
              className="text-xs font-bold text-primary-400 hover:text-primary-300 transition-colors inline-flex items-center gap-1 mt-1">
              <span>{lang === 'id' ? 'Buka Google Maps' : 'Open in Google Maps'} →</span>
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 text-xs text-slate-500 gap-4">
          <p>{t.copyright}</p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-slate-400 transition-colors">{lang === 'id' ? 'Kebijakan Privasi' : 'Privacy Policy'}</a>
            <span>•</span>
            <a href="#" className="hover:text-slate-400 transition-colors">{lang === 'id' ? 'Syarat & Ketentuan' : 'Terms & Conditions'}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
