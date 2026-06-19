import React, { useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAllGallery } from '../../hooks/useGallery';
import { useData } from '../../contexts/DataContext';
import FormModal from '../components/FormModal';
import ImageUpload from '../components/ImageUpload';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, ToggleLeft, ToggleRight } from 'lucide-react';

const empty = { title: '', description: '', image_url: '', sort_order: 0, is_active: true };

export default function GalleryAdmin() {
  const { data, loading, refetch } = useAllGallery();
  const { refreshEntity } = useData();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);

  function openCreate() { setEditing(null); setForm({ ...empty, sort_order: data.length + 1 }); setModalOpen(true); }
  function openEdit(row) { setEditing(row); setForm({ title: row.title, description: row.description || '', image_url: row.image_url, sort_order: row.sort_order, is_active: row.is_active }); setModalOpen(true); }
  function set(k, v) { setForm(f => ({ ...f, [k]: v })); }

  async function handleSave() {
    if (!form.title.trim()) { toast.error('Judul gambar wajib diisi.'); return; }
    if (!form.image_url) { toast.error('Gambar wajib diunggah atau URL diisi.'); return; }
    setSaving(true);
    console.log("TABLE:", "gallery");
    console.log("PAYLOAD:", form);
    try {
      if (editing) {
        const { data: result, error } = await supabase.from('gallery').update(form).eq('id', editing.id).select();
        console.log("RESULT:", result);
        console.log("ERROR:", error);
        if (error) {
          toast.error(error.message);
          throw error;
        }
        toast.success('Galeri berhasil diperbarui!');
      } else {
        const { data: result, error } = await supabase.from('gallery').insert(form).select();
        console.log("RESULT:", result);
        console.log("ERROR:", error);
        if (error) {
          toast.error(error.message);
          throw error;
        }
        toast.success('Foto berhasil ditambahkan!');
      }
      setModalOpen(false);
      refreshEntity('gallery');
      refetch();
    } catch (e) {
      if (e.message && !e.message.includes('berhasil')) {
        toast.error(e.message);
      }
    }
    finally { setSaving(false); }
  }

  async function handleDelete(id) {
    if (!window.confirm('Hapus foto ini? Tindakan tidak dapat dibatalkan.')) return;
    console.log("TABLE:", "gallery");
    console.log("PAYLOAD:", { id });
    try {
      const { data: result, error } = await supabase.from('gallery').delete().eq('id', id).select();
      console.log("RESULT:", result);
      console.log("ERROR:", error);
      if (error) {
        toast.error(error.message);
        throw error;
      }
      toast.success('Foto dihapus.');
      refreshEntity('gallery');
      refetch();
    } catch (e) {
      if (e.message && !e.message.includes('Foto dihapus')) {
        toast.error(e.message);
      }
    }
  }

  async function toggleActive(row) {
    const payload = { is_active: !row.is_active };
    console.log("TABLE:", "gallery");
    console.log("PAYLOAD:", payload);
    try {
      const { data: result, error } = await supabase.from('gallery').update(payload).eq('id', row.id).select();
      console.log("RESULT:", result);
      console.log("ERROR:", error);
      if (error) {
        toast.error(error.message);
        throw error;
      }
      toast.success(row.is_active ? 'Foto disembunyikan.' : 'Foto ditampilkan.');
      refreshEntity('gallery');
      refetch();
    } catch (e) {
      if (e.message && !e.message.includes('Foto')) {
        toast.error(e.message);
      }
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Galeri Kegiatan</h1>
          <p className="text-slate-400 text-sm mt-1">{data.length} foto tersedia</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-500 text-white font-bold rounded-xl text-sm transition-all shadow-lg shadow-primary-500/20">
          <Plus className="h-4 w-4" /> Upload Foto
        </button>
      </div>

      {/* Image grid */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6">
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => <div key={i} className="aspect-square bg-slate-800 rounded-2xl animate-pulse" />)}
          </div>
        ) : data.length === 0 ? (
          <div className="py-16 text-center text-slate-500">
            <p className="text-sm">Belum ada foto. Mulai upload gambar kegiatan sekolah.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {data.map((item) => (
              <div key={item.id} className={`relative group rounded-2xl overflow-hidden border transition-colors ${item.is_active ? 'border-slate-700' : 'border-slate-800 opacity-50'}`}>
                <div className="aspect-square">
                  <img src={item.image_url} alt={item.title} className="w-full h-full object-cover" />
                </div>
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-slate-950/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-3">
                  <div>
                    <p className="text-white text-xs font-semibold truncate">{item.title}</p>
                    {item.description && <p className="text-slate-300 text-xs mt-0.5 line-clamp-2">{item.description}</p>}
                  </div>
                  <div className="flex items-center gap-2 justify-end">
                    <button onClick={() => toggleActive(item)} title={item.is_active ? 'Sembunyikan' : 'Tampilkan'} className="p-1.5 bg-white/10 hover:bg-amber-400/20 text-slate-300 hover:text-amber-400 rounded-lg transition-all">
                      {item.is_active ? <ToggleRight className="h-4 w-4" /> : <ToggleLeft className="h-4 w-4" />}
                    </button>
                    <button onClick={() => openEdit(item)} className="p-1.5 bg-white/10 hover:bg-primary-400/20 text-slate-300 hover:text-primary-400 rounded-lg transition-all"><Pencil className="h-4 w-4" /></button>
                    <button onClick={() => handleDelete(item.id)} className="p-1.5 bg-white/10 hover:bg-red-400/20 text-slate-300 hover:text-red-400 rounded-lg transition-all"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </div>
                <div className={`absolute top-2 left-2 h-2 w-2 rounded-full ${item.is_active ? 'bg-emerald-400' : 'bg-slate-500'}`} />
                <div className="absolute top-2 right-2 text-[10px] bg-slate-900/80 text-slate-300 px-1.5 py-0.5 rounded font-mono">#{item.sort_order}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      <FormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Foto Galeri' : 'Upload Foto Baru'} onSubmit={handleSave} loading={saving} size="md">
        <div className="space-y-5">
          <ImageUpload currentUrl={form.image_url} onUpload={(url) => set('image_url', url)} folder="gallery" label="Foto *" />
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-1.5">Judul *</label>
            <input value={form.title} onChange={e => set('title', e.target.value)} placeholder="Nama kegiatan atau keterangan foto..." className="w-full bg-slate-800 border border-slate-700 focus:border-primary-500 text-slate-200 placeholder-slate-500 rounded-xl px-4 py-2.5 text-sm outline-none transition-all" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-1.5">Deskripsi (opsional)</label>
            <textarea value={form.description} onChange={e => set('description', e.target.value)} rows={2} placeholder="Keterangan tambahan..." className="w-full bg-slate-800 border border-slate-700 focus:border-primary-500 text-slate-200 placeholder-slate-500 rounded-xl px-4 py-2.5 text-sm outline-none transition-all resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-1.5">Urutan tampil</label>
              <input type="number" min={1} value={form.sort_order} onChange={e => set('sort_order', Number(e.target.value))} className="w-full bg-slate-800 border border-slate-700 focus:border-primary-500 text-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-1.5">Tampilkan</label>
              <select value={form.is_active ? 'true' : 'false'} onChange={e => set('is_active', e.target.value === 'true')} className="w-full bg-slate-800 border border-slate-700 focus:border-primary-500 text-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none transition-all">
                <option value="true">Ya — Tampilkan</option>
                <option value="false">Tidak — Sembunyikan</option>
              </select>
            </div>
          </div>
        </div>
      </FormModal>
    </div>
  );
}
