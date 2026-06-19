import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { useSchoolSettings } from '../../contexts/SettingsContext';
import toast from 'react-hot-toast';
import { Save, Loader2, Globe, ExternalLink } from 'lucide-react';

export default function PPDBAdmin() {
  const { ppdbSettings, refreshSettings } = useSchoolSettings();
  const [ppdb, setPpdb] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (ppdbSettings) {
      setPpdb({
        title: ppdbSettings.title || '',
        description: ppdbSettings.description || '',
        form_url: ppdbSettings.form_url || '',
        is_open: ppdbSettings.is_open !== false
      });
      setLoading(false);
    }
  }, [ppdbSettings]);

  function set(key, value) {
    setPpdb(p => ({ ...p, [key]: value }));
  }

  async function handleSave() {
    if (!ppdb) return;
    if (!ppdb.title.trim() || !ppdb.description.trim()) {
      toast.error('Judul dan deskripsi PPDB wajib diisi.');
      return;
    }
    setSaving(true);
    console.log("TABLE:", "ppdb_settings");
    console.log("PAYLOAD:", ppdb);
    try {
      const { data: result, error } = await supabase
        .from('ppdb_settings')
        .update(ppdb)
        .eq('id', 1)
        .select();

      console.log("RESULT:", result);
      console.log("ERROR:", error);

      if (error) {
        toast.error(error.message);
        console.error("Postgres error details in PPDBAdmin:", error);
        throw error;
      }
      await refreshSettings();
      toast.success('Pengaturan PPDB berhasil disimpan!');
    } catch (e) {
      if (e.message && !e.message.includes('Pengaturan PPDB berhasil disimpan')) {
        toast.error('Gagal menyimpan: ' + e.message);
      }
    } finally {
      setSaving(false);
    }
  }

  if (loading || !ppdb) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 text-primary-400 animate-spin" />
      </div>
    );
  }

  const inputCls = "w-full bg-slate-800 border border-slate-700 focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 text-slate-200 placeholder-slate-500 rounded-xl px-4 py-2.5 text-sm outline-none transition-all";

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Pengaturan PPDB</h1>
          <p className="text-slate-400 text-sm mt-1">Atur informasi pendaftaran peserta didik baru secara dinamis</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary-600 hover:bg-primary-500 disabled:opacity-60 text-white font-bold rounded-xl text-sm transition-all shadow-lg shadow-primary-500/20"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {saving ? 'Menyimpan...' : 'Simpan'}
        </button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
        {/* Status toggle */}
        <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-2xl border border-slate-700">
          <div>
            <p className="font-bold text-white">Status Pendaftaran (Buka/Tutup)</p>
            <p className="text-xs text-slate-400 mt-1">Tampilkan atau sembunyikan tombol/link pendaftaran PPDB di website utama</p>
          </div>
          <button
            onClick={() => set('is_open', !ppdb.is_open)}
            className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors duration-200 ${
              ppdb.is_open ? 'bg-primary-600' : 'bg-slate-600'
            }`}
          >
            <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-200 ${
              ppdb.is_open ? 'translate-x-6' : 'translate-x-1'
            }`} />
          </button>
        </div>

        <div className={`text-sm font-semibold text-center py-2.5 rounded-xl ${
          ppdb.is_open ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-800 text-slate-500'
        }`}>
          {ppdb.is_open ? '✅ Pendaftaran DIBUKA — Tombol daftar aktif di website' : '🔒 Pendaftaran DITUTUP — Tombol daftar disembunyikan'}
        </div>

        {/* Text Fields */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-1.5">Judul PPDB</label>
            <input
              value={ppdb.title}
              onChange={e => set('title', e.target.value)}
              className={inputCls}
              placeholder="Pendaftaran Peserta Didik Baru..."
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-1.5">Deskripsi PPDB</label>
            <textarea
              value={ppdb.description}
              onChange={e => set('description', e.target.value)}
              rows={4}
              className={`${inputCls} resize-none`}
              placeholder="Daftarkan segera putra-putri terbaik Anda..."
            />
          </div>
        </div>

        {/* Form URL */}
        <div className="pt-2 border-t border-slate-800">
          <label className="block text-sm font-semibold text-slate-300 mb-1.5">Link / URL Formulir Pendaftaran</label>
          <div className="flex gap-2">
            <input
              type="url"
              value={ppdb.form_url}
              onChange={e => set('form_url', e.target.value)}
              placeholder="https://forms.google.com/..."
              className={`${inputCls} flex-1`}
            />
            {ppdb.form_url && (
              <a
                href={ppdb.form_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-xl border border-slate-700 transition-all flex items-center justify-center"
              >
                <ExternalLink className="h-4.5 w-4.5" />
              </a>
            )}
          </div>
          <p className="text-xs text-slate-500 mt-1">Masukkan tautan Google Form, Typeform, atau formulir online eksternal lainnya</p>
        </div>
      </div>
    </div>
  );
}
