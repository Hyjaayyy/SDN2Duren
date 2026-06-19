import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { useSchoolSettings } from '../../contexts/SettingsContext';
import ImageUpload from '../components/ImageUpload';
import toast from 'react-hot-toast';
import { Save, Loader2, Award, Info, Trash2 } from 'lucide-react';

export default function LogoManagementAdmin() {
  const { settings, refreshSettings } = useSchoolSettings();
  const [logoUrl, setLogoUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (settings) {
      setLogoUrl(settings.logo_url || '');
      setLoading(false);
    }
  }, [settings]);

  async function handleSave() {
    setSaving(true);
    const payload = { logo_url: logoUrl || null };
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
        console.error("Postgres error details in LogoManagementAdmin:", error);
        throw error;
      }
      await refreshSettings();
      toast.success('Logo sekolah berhasil diperbarui!');
    } catch (e) {
      if (e.message && !e.message.includes('Logo sekolah berhasil diperbarui')) {
        toast.error('Gagal memperbarui logo: ' + e.message);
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
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Kelola Logo Sekolah</h1>
        <p className="text-slate-400 text-sm mt-1">Ganti logo sekolah yang tampil pada header navbar dan footer website publik</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
        <div className="flex items-center gap-2 text-primary-400 text-sm font-bold pb-3 border-b border-slate-800">
          <Award className="h-5 w-5" />
          <span>Upload & Preview Logo</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Preview Box */}
          <div className="flex flex-col items-center justify-center p-8 bg-slate-950/50 border-2 border-dashed border-slate-800 rounded-3xl min-h-[250px]">
            {logoUrl ? (
              <div className="text-center space-y-4">
                <img
                  src={logoUrl}
                  alt="School Logo Preview"
                  className="h-28 max-w-full object-contain mx-auto bg-white p-3 rounded-xl shadow-md"
                />
                <p className="text-xs text-slate-500 font-medium">Logo Aktif Saat Ini</p>
                <button
                  type="button"
                  onClick={() => setLogoUrl('')}
                  className="inline-flex items-center gap-1.5 text-xs text-red-400 hover:text-red-300 font-bold"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Hapus Logo
                </button>
              </div>
            ) : (
              <div className="text-center space-y-2 text-slate-500">
                <Award className="h-12 w-12 mx-auto stroke-1" />
                <p className="text-sm font-semibold">Belum Ada Logo Custom</p>
                <p className="text-xs">Menggunakan ikon default (Ikon Topi Toga)</p>
              </div>
            )}
          </div>

          {/* Upload Widget */}
          <div className="space-y-4">
            <label className="block text-sm font-semibold text-slate-300">Pilih File Logo Baru</label>
            <ImageUpload
              currentUrl={logoUrl}
              onUpload={setLogoUrl}
              folder="logo"
            />
            <div className="p-4 bg-slate-800/30 border border-slate-800 rounded-2xl flex items-start gap-2.5 text-slate-400 text-xs leading-relaxed">
              <Info className="h-4.5 w-4.5 text-primary-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-slate-300 mb-0.5">Format yang Disarankan</p>
                <p>Gunakan gambar PNG transparan berukuran persegi atau horizontal kecil agar pas dengan navigasi menu. Maksimal ukuran file adalah 2MB.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800 flex justify-end">
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 px-5 py-2.5 bg-primary-600 hover:bg-primary-500 disabled:opacity-60 text-white font-bold rounded-xl text-sm transition-all shadow-lg shadow-primary-500/20"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {saving ? 'Menyimpan...' : 'Simpan Perubahan Logo'}
          </button>
        </div>
      </div>
    </div>
  );
}
