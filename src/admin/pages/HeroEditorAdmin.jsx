import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { useSchoolSettings } from '../../contexts/SettingsContext';
import ImageUpload from '../components/ImageUpload';
import toast from 'react-hot-toast';
import { Save, Loader2, Sparkles, Info } from 'lucide-react';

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

export default function HeroEditorAdmin() {
  const { settings, refreshSettings } = useSchoolSettings();
  const [heroData, setHeroData] = useState({
    hero_title: '',
    hero_subtitle: '',
    hero_image_url: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (settings) {
      setHeroData({
        hero_title: settings.hero_title || '',
        hero_subtitle: settings.hero_subtitle || '',
        hero_image_url: settings.hero_image_url || ''
      });
      setLoading(false);
    }
  }, [settings]);

  function set(key, value) {
    setHeroData(prev => ({ ...prev, [key]: value }));
  }

  async function handleSave() {
    setSaving(true);
    const payload = {
      hero_title: heroData.hero_title,
      hero_subtitle: heroData.hero_subtitle,
      hero_image_url: heroData.hero_image_url || null
    };
    console.log("TABLE:", "school_settings");
    console.log("PAYLOAD:", payload);
    try {
      const { data: result, error } = await supabase
        .from('school_settings')
        .update(payload)
        .eq('id', 1)
        .select();

      console.log("RESULT:", result);
      console.log("ERROR:", error);

      if (error) {
        toast.error(error.message);
        console.error("Postgres error details in HeroEditorAdmin:", error);
        throw error;
      }
      await refreshSettings();
      toast.success('Hero section berhasil diperbarui!');
    } catch (e) {
      if (e.message && !e.message.includes('Hero section berhasil diperbarui')) {
        toast.error('Gagal memperbarui Hero section: ' + e.message);
      }
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 text-primary-400 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Edit Hero Section</h1>
        <p className="text-slate-400 text-sm mt-1">Sesuaikan judul utama, subjudul, dan ilustrasi gambar di bagian atas halaman depan website</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
        <div className="flex items-center gap-2 text-primary-400 text-sm font-bold pb-3 border-b border-slate-800">
          <Sparkles className="h-5 w-5" />
          <span>Editor & Konten Hero</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Text Fields */}
          <div className="space-y-5">
            <InputField
              label="Judul Utama Hero"
              value={heroData.hero_title}
              onChange={v => set('hero_title', v)}
              placeholder="Selamat Datang di SD Negeri 2 Duren"
            />
            
            <InputField
              label="Subjudul Deskripsi"
              value={heroData.hero_subtitle}
              onChange={v => set('hero_subtitle', v)}
              placeholder="Membentuk Generasi Cerdas..."
              rows={6}
            />

            <div className="p-4 bg-slate-800/30 border border-slate-800 rounded-2xl flex items-start gap-2.5 text-slate-400 text-xs leading-relaxed">
              <Info className="h-4.5 w-4.5 text-primary-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-slate-300 mb-0.5">Tips Pewarnaan</p>
                <p>Kata "SD Negeri 2 Duren" di dalam Judul Hero secara otomatis akan diberi warna gradasi biru-sky khas website agar tampil menawan.</p>
              </div>
            </div>
          </div>

          {/* Image Field */}
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-1.5">Gambar Utama Hero (Ilustrasi Siswa)</label>
              <ImageUpload
                currentUrl={heroData.hero_image_url}
                onUpload={url => set('hero_image_url', url)}
                folder="hero"
              />
            </div>

            {heroData.hero_image_url && (
              <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
                <p className="text-xs text-slate-500 font-bold mb-2 uppercase tracking-wider">Preview Gambar Terpilih</p>
                <img
                  src={heroData.hero_image_url}
                  alt="Hero illustration preview"
                  className="w-full h-44 object-cover rounded-xl border border-slate-800 shadow-sm"
                />
              </div>
            )}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800 flex justify-end">
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 px-5 py-2.5 bg-primary-600 hover:bg-primary-500 disabled:opacity-60 text-white font-bold rounded-xl text-sm transition-all shadow-lg shadow-primary-500/20"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {saving ? 'Menyimpan...' : 'Simpan Perubahan Hero'}
          </button>
        </div>
      </div>
    </div>
  );
}
