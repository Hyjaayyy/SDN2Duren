import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

const SettingsContext = createContext(null);

const fallbackSettings = {
  school_name: 'SD Negeri 2 Duren',
  logo_url: null,
  hero_title: 'Selamat Datang di SD Negeri 2 Duren',
  hero_subtitle: 'Membentuk Generasi Cerdas, Kreatif, dan Berkarakter melalui kurikulum bertaraf nasional dengan pendekatan personal yang mendukung tumbuh kembang anak secara holistik.',
  hero_image_url: null,
  about_heading: 'Visi Unggul Dalam Prestasi & Karakter',
  about_desc: 'Kami berkomitmen untuk menyediakan lingkungan belajar yang inklusif dan progresif. Fokus utama kami bukan hanya nilai akademik, melainkan pembentukan integritas, kreativitas, dan kemampuan berpikir kritis.',
  about_image_url: null,
  vision: 'Mewujudkan generasi penerus bangsa yang unggul dalam ilmu pengetahuan, berkarakter mulia, kreativitas, dan mandiri.',
  mission: `1. Menyelenggarakan pendidikan dasar yang bermutu dan berorientasi pada perkembangan teknologi.\n2. Membentuk karakter siswa yang religius, jujur, disiplin, dan bertanggung jawab.\n3. Mengembangkan bakat, kreativitas, dan potensi siswa secara optimal.`,
  phone: '(021) 1234-5678',
  email: 'info@sdnegeri.sch.id',
  address: 'Jl. Pendidikan No. 123, Jakarta Selatan, 2 Duren',
  google_maps_url: 'https://maps.google.com',
  facebook_url: '#',
  instagram_url: '#',
  youtube_url: '#',
  footer_text: 'Mewujudkan generasi penerus bangsa yang unggul dalam ilmu pengetahuan dan mulia dalam akhlak.',
  stat_1_value: 15,
  stat_1_label: 'Prestasi Internasional',
  stat_2_value: 120,
  stat_2_label: 'Juara Nasional',
  stat_3_value: 85,
  stat_3_label: 'Tingkat Provinsi',
  stat_4_value: 200,
  stat_4_label: 'Tingkat Kota'
};

const fallbackPPDB = {
  title: 'Pendaftaran Peserta Didik Baru 2024/2025',
  description: 'Daftarkan segera putra-putri terbaik Anda untuk mendapatkan pendidikan berkualitas dengan fasilitas terbaik di kelasnya.',
  form_url: 'https://forms.google.com',
  is_open: true
};

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(null);
  const [ppdbSettings, setPpdbSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSettings = useCallback(async () => {
    setLoading(true);
    try {
      // Fetch school settings
      const { data: settingsData, error: settingsError } = await supabase
        .from('school_settings')
        .select('*')
        .eq('id', 1)
        .maybeSingle();

      // Fetch PPDB settings
      const { data: ppdbData, error: ppdbError } = await supabase
        .from('ppdb_settings')
        .select('*')
        .eq('id', 1)
        .maybeSingle();

      if (settingsError) console.error('Error fetching settings:', settingsError);
      if (ppdbError) console.error('Error fetching PPDB settings:', ppdbError);

      setSettings(settingsData || fallbackSettings);
      setPpdbSettings(ppdbData || fallbackPPDB);
      setError(null);
    } catch (err) {
      console.error('SettingsContext fetch error:', err);
      setSettings(fallbackSettings);
      setPpdbSettings(fallbackPPDB);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  return (
    <SettingsContext.Provider value={{
      settings,
      ppdbSettings,
      loading,
      error,
      refreshSettings: fetchSettings
    }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSchoolSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSchoolSettings must be used within a SettingsProvider');
  }
  return context;
}
