import { useSchoolSettings } from '../contexts/SettingsContext';

export function useSchoolProfile() {
  const { settings, loading, error } = useSchoolSettings();

  // Backward compatibility mapping for old keys if needed
  const mappedSettings = settings ? {
    ...settings,
    // Map stats for compatibility
    stat_international: settings.stat_1_value,
    stat_national: settings.stat_2_value,
    stat_provincial: settings.stat_3_value,
    stat_city: settings.stat_4_value,
    // Map PPDB settings fields if accessed via profile
    ppdb_title_id: settings.ppdb_title_id || 'Pendaftaran Peserta Didik Baru 2024/2025',
    ppdb_title_en: settings.ppdb_title_en || 'New Student Admission 2024/2025',
    ppdb_desc_id: settings.ppdb_desc_id || 'Daftarkan segera putra-putri terbaik Anda.',
    ppdb_desc_en: settings.ppdb_desc_en || 'Register your children now.',
    ppdb_form_url: settings.ppdb_form_url || 'https://forms.google.com',
    ppdb_is_open: settings.ppdb_is_open !== undefined ? settings.ppdb_is_open : true
  } : null;

  return { data: mappedSettings, loading, error };
}
