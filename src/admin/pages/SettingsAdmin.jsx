import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { useSchoolSettings } from '../../contexts/SettingsContext';
import ImageUpload from '../components/ImageUpload';
import toast from 'react-hot-toast';
import { Save, Loader2, Info, Building2, MapPin, BarChart2, Globe, Heart } from 'lucide-react';

const TABS = [
  { id: 'general', label: 'Profil & Visi Misi', icon: Building2 },
  { id: 'stats', label: 'Statistik Sekolah', icon: BarChart2 },
  { id: 'contact', label: 'Kontak & Sosial', icon: MapPin },
  { id: 'footer', label: 'Footer & Lainnya', icon: Globe },
];

function InputField({ label, value, onChange, placeholder, type = 'text', rows }) {
  const cls = "w-full bg-slate-800 border border-slate-700 focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 text-slate-200 placeholder-slate-500 rounded-xl px-4 py-2.5 text-sm outline-none transition-all";
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-300 mb-1.5">{label}</label>
      {rows
        ? <textarea value={value} onChange={e => onChange(e.target.value)} rows={rows} placeholder={placeholder} className={`${cls} resize-none`} />
        : <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className={cls} />
      }
    </div>
  );
}

export default function SettingsAdmin() {
  const { settings: initialSettings, refreshSettings } = useSchoolSettings();
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState('general');

  useEffect(() => {
    if (initialSettings) {
      setSettings({ ...initialSettings });
      setLoading(false);
    }
  }, [initialSettings]);

  function set(key, value) {
    setSettings(prev => ({ ...prev, [key]: value }));
  }

  async function handleSave() {
    if (!settings) return;
    setSaving(true);
    console.log("TABLE:", "school_settings");
    console.log("PAYLOAD:", settings);
    try {
      const { data: result, error } = await supabase
        .from('school_settings')
        .update(settings)
        .eq('id', 1)
        .select();

      console.log("RESULT:", result);
      console.log("ERROR:", error);

      if (error) {
        toast.error(error.message);
        console.error("Postgres error details in SettingsAdmin:", error);
        throw error;
      }
      await refreshSettings();
      toast.success('Pengaturan global berhasil disimpan!');
    } catch (e) {
      // Toast message is already triggered above if it's a supabase error,
      // but if it's a network error or javascript error, handle it here.
      if (e.message && !e.message.includes('Pengaturan global berhasil disimpan')) {
        toast.error('Gagal menyimpan: ' + e.message);
      }
    } finally {
      setSaving(false);
    }
  }

  if (loading || !settings) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 text-primary-400 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Pengaturan Global</h1>
          <p className="text-slate-400 text-sm mt-1">Control center CMS — Perubahan langsung diterapkan di website utama</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary-600 hover:bg-primary-500 disabled:opacity-60 text-white font-bold rounded-xl text-sm transition-all shadow-lg shadow-primary-500/20"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {saving ? 'Menyimpan...' : 'Simpan Semua'}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1 p-1 bg-slate-900 border border-slate-800 rounded-2xl w-fit">
        {TABS.map(t => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                tab === t.id ? 'bg-primary-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        {tab === 'general' && (
          <div className="space-y-6">
            <h2 className="text-base font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
              <Building2 className="h-5 w-5 text-primary-500" />
              Profil Sekolah & Visi Misi
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="space-y-5">
                <InputField
                  label="Nama Sekolah"
                  value={settings.school_name || ''}
                  onChange={v => set('school_name', v)}
                  placeholder="SD Negeri 2 Duren"
                />
                <InputField
                  label="Visi Sekolah"
                  value={settings.vision || ''}
                  onChange={v => set('vision', v)}
                  placeholder="Mewujudkan..."
                  rows={3}
                />
                <InputField
                  label="Misi Sekolah (Gunakan baris baru untuk setiap poin misi)"
                  value={settings.mission || ''}
                  onChange={v => set('mission', v)}
                  placeholder="1. Menyediakan...\n2. Membentuk..."
                  rows={5}
                />
              </div>

              <div className="space-y-5">
                <InputField
                  label="Heading Tentang Kami (About heading)"
                  value={settings.about_heading || ''}
                  onChange={v => set('about_heading', v)}
                  placeholder="Visi Unggul..."
                />
                <InputField
                  label="Deskripsi Tentang Kami"
                  value={settings.about_desc || ''}
                  onChange={v => set('about_desc', v)}
                  placeholder="Kami berkomitmen..."
                  rows={4}
                />
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-1.5">Foto Tentang Kami (About Image)</label>
                  <ImageUpload
                    currentUrl={settings.about_image_url || ''}
                    onUpload={url => set('about_image_url', url)}
                    folder="settings"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'stats' && (
          <div className="space-y-6">
            <h2 className="text-base font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
              <BarChart2 className="h-5 w-5 text-primary-500" />
              Statistik Sekolah
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Stat 1 */}
              <div className="p-4 bg-slate-800/40 border border-slate-800 rounded-xl space-y-3">
                <InputField
                  label="Statistik 1 - Label"
                  value={settings.stat_1_label || ''}
                  onChange={v => set('stat_1_label', v)}
                  placeholder="Prestasi Internasional"
                />
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-1.5">Statistik 1 - Nilai (Angka)</label>
                  <input
                    type="number"
                    value={settings.stat_1_value || 0}
                    onChange={e => set('stat_1_value', Number(e.target.value))}
                    className="w-full bg-slate-800 border border-slate-700 focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 text-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none transition-all font-bold text-lg"
                  />
                </div>
              </div>

              {/* Stat 2 */}
              <div className="p-4 bg-slate-800/40 border border-slate-800 rounded-xl space-y-3">
                <InputField
                  label="Statistik 2 - Label"
                  value={settings.stat_2_label || ''}
                  onChange={v => set('stat_2_label', v)}
                  placeholder="Juara Nasional"
                />
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-1.5">Statistik 2 - Nilai (Angka)</label>
                  <input
                    type="number"
                    value={settings.stat_2_value || 0}
                    onChange={e => set('stat_2_value', Number(e.target.value))}
                    className="w-full bg-slate-800 border border-slate-700 focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 text-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none transition-all font-bold text-lg"
                  />
                </div>
              </div>

              {/* Stat 3 */}
              <div className="p-4 bg-slate-800/40 border border-slate-800 rounded-xl space-y-3">
                <InputField
                  label="Statistik 3 - Label"
                  value={settings.stat_3_label || ''}
                  onChange={v => set('stat_3_label', v)}
                  placeholder="Tingkat Provinsi"
                />
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-1.5">Statistik 3 - Nilai (Angka)</label>
                  <input
                    type="number"
                    value={settings.stat_3_value || 0}
                    onChange={e => set('stat_3_value', Number(e.target.value))}
                    className="w-full bg-slate-800 border border-slate-700 focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 text-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none transition-all font-bold text-lg"
                  />
                </div>
              </div>

              {/* Stat 4 */}
              <div className="p-4 bg-slate-800/40 border border-slate-800 rounded-xl space-y-3">
                <InputField
                  label="Statistik 4 - Label"
                  value={settings.stat_4_label || ''}
                  onChange={v => set('stat_4_label', v)}
                  placeholder="Tingkat Kota"
                />
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-1.5">Statistik 4 - Nilai (Angka)</label>
                  <input
                    type="number"
                    value={settings.stat_4_value || 0}
                    onChange={e => set('stat_4_value', Number(e.target.value))}
                    className="w-full bg-slate-800 border border-slate-700 focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 text-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none transition-all font-bold text-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'contact' && (
          <div className="space-y-6">
            <h2 className="text-base font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary-500" />
              Kontak & Lokasi
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <InputField
                label="Nomor Telepon Sekolah"
                value={settings.phone || ''}
                onChange={v => set('phone', v)}
                placeholder="(021) 1234-5678"
              />
              <InputField
                label="Alamat Email Sekolah"
                value={settings.email || ''}
                onChange={v => set('email', v)}
                placeholder="info@sdnegeri.sch.id"
                type="email"
              />
              <InputField
                label="Alamat Lengkap"
                value={settings.address || ''}
                onChange={v => set('address', v)}
                placeholder="Jl. Pendidikan No. 123..."
                rows={2}
              />
              <InputField
                label="URL Google Maps Embed / Link"
                value={settings.google_maps_url || ''}
                onChange={v => set('google_maps_url', v)}
                placeholder="https://maps.google.com/..."
              />
            </div>

            <h2 className="text-base font-bold text-white border-b border-slate-800 pb-3 pt-4 flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary-500" />
              Media Sosial
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <InputField
                label="Link Facebook"
                value={settings.facebook_url || ''}
                onChange={v => set('facebook_url', v)}
                placeholder="https://facebook.com/..."
              />
              <InputField
                label="Link Instagram"
                value={settings.instagram_url || ''}
                onChange={v => set('instagram_url', v)}
                placeholder="https://instagram.com/..."
              />
              <InputField
                label="Link YouTube"
                value={settings.youtube_url || ''}
                onChange={v => set('youtube_url', v)}
                placeholder="https://youtube.com/..."
              />
            </div>
          </div>
        )}

        {tab === 'footer' && (
          <div className="space-y-6">
            <h2 className="text-base font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary-500" />
              Footer & Pengaturan Tambahan
            </h2>
            <div className="max-w-2xl">
              <InputField
                label="Deskripsi / Teks Footer"
                value={settings.footer_text || ''}
                onChange={v => set('footer_text', v)}
                placeholder="Mewujudkan generasi..."
                rows={4}
              />
            </div>
            
            <div className="p-4 bg-slate-800/30 border border-slate-800 rounded-2xl flex items-start gap-3 text-slate-400 text-xs leading-relaxed max-w-2xl">
              <Info className="h-5 w-5 text-primary-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-slate-300 mb-1">Catatan Pengaturan</p>
                <p>Pengaturan logo sekolah, gambar background hero, dan pengaturan pembukaan PPDB dapat diedit secara terpisah di menu navigasi sebelah kiri untuk hasil pengerjaan yang lebih fokus.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
