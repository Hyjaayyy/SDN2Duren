import React, { useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAllNews } from '../../hooks/useNews';
import { useData } from '../../contexts/DataContext';
import DataTable from '../components/DataTable';
import FormModal from '../components/FormModal';
import ImageUpload from '../components/ImageUpload';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, Eye, EyeOff } from 'lucide-react';

const empty = { title: '', summary: '', content: '', image_url: '', published_at: new Date().toISOString().slice(0, 10), is_published: true };

function Badge({ published }) {
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full ${published ? 'bg-emerald-500/15 text-emerald-400' : 'bg-slate-700 text-slate-400'}`}>
      {published ? '● Publikasi' : '○ Draft'}
    </span>
  );
}

export default function NewsAdmin() {
  const { data, loading, refetch } = useAllNews();
  const { refreshEntity } = useData();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  function openCreate() { setEditing(null); setForm(empty); setModalOpen(true); }
  function openEdit(row) { setEditing(row); setForm({ title: row.title, summary: row.summary, content: row.content || '', image_url: row.image_url || '', published_at: row.published_at, is_published: row.is_published }); setModalOpen(true); }
  function set(k, v) { setForm(f => ({ ...f, [k]: v })); }

  async function handleSave() {
    if (!form.title.trim() || !form.summary.trim()) { toast.error('Judul dan ringkasan wajib diisi.'); return; }
    setSaving(true);
    console.log("TABLE:", "news");
    console.log("PAYLOAD:", form);
    try {
      if (editing) {
        const { data: result, error } = await supabase.from('news').update(form).eq('id', editing.id).select();
        console.log("RESULT:", result);
        console.log("ERROR:", error);
        if (error) {
          toast.error(error.message);
          throw error;
        }
        toast.success('Berita berhasil diperbarui!');
      } else {
        const { data: result, error } = await supabase.from('news').insert(form).select();
        console.log("RESULT:", result);
        console.log("ERROR:", error);
        if (error) {
          toast.error(error.message);
          throw error;
        }
        toast.success('Berita berhasil ditambahkan!');
      }
      setModalOpen(false);
      refreshEntity('news');
      refetch();
    } catch (e) {
      if (e.message && !e.message.includes('Berita berhasil')) {
        toast.error(e.message);
      }
    }
    finally { setSaving(false); }
  }

  async function handleDelete(id) {
    if (!window.confirm('Hapus berita ini? Tindakan tidak dapat dibatalkan.')) return;
    console.log("TABLE:", "news");
    console.log("PAYLOAD:", { id });
    try {
      const { data: result, error } = await supabase.from('news').delete().eq('id', id).select();
      console.log("RESULT:", result);
      console.log("ERROR:", error);
      if (error) {
        toast.error(error.message);
        throw error;
      }
      toast.success('Berita dihapus.');
      refreshEntity('news');
      refetch();
    } catch (e) {
      if (e.message && !e.message.includes('Berita dihapus')) {
        toast.error(e.message);
      }
    }
  }

  async function togglePublish(row) {
    const payload = { is_published: !row.is_published };
    console.log("TABLE:", "news");
    console.log("PAYLOAD:", payload);
    try {
      const { data: result, error } = await supabase.from('news').update(payload).eq('id', row.id).select();
      console.log("RESULT:", result);
      console.log("ERROR:", error);
      if (error) {
        toast.error(error.message);
        throw error;
      }
      toast.success(row.is_published ? 'Berita dijadikan draft.' : 'Berita dipublikasikan.');
      refreshEntity('news');
      refetch();
    } catch (e) {
      if (e.message && !e.message.includes('Berita')) {
        toast.error(e.message);
      }
    }
  }

  const columns = [
    { key: 'image_url', label: 'Gambar', render: (url) => url ? <img src={url} alt="" className="h-10 w-16 object-cover rounded-lg" /> : <div className="h-10 w-16 bg-slate-700 rounded-lg" /> },
    { key: 'title', label: 'Judul', sortable: true, render: (v) => <span className="font-semibold text-slate-200">{v}</span> },
    { key: 'published_at', label: 'Tanggal', sortable: true },
    { key: 'is_published', label: 'Status', render: (v) => <Badge published={v} /> },
    { key: 'id', label: 'Aksi', render: (_, row) => (
      <div className="flex items-center gap-2">
        <button onClick={() => togglePublish(row)} title={row.is_published ? 'Jadikan Draft' : 'Publikasikan'} className="p-1.5 text-slate-400 hover:text-amber-400 hover:bg-amber-400/10 rounded-lg transition-all">
          {row.is_published ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
        <button onClick={() => openEdit(row)} className="p-1.5 text-slate-400 hover:text-primary-400 hover:bg-primary-400/10 rounded-lg transition-all"><Pencil className="h-4 w-4" /></button>
        <button onClick={() => handleDelete(row.id)} className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"><Trash2 className="h-4 w-4" /></button>
      </div>
    )},
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Berita & Artikel</h1>
          <p className="text-slate-400 text-sm mt-1">{data.length} artikel tersedia</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-500 text-white font-bold rounded-xl text-sm transition-all shadow-lg shadow-primary-500/20">
          <Plus className="h-4 w-4" /> Tambah Berita
        </button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6">
        <DataTable columns={columns} data={data} loading={loading} searchPlaceholder="Cari judul berita..." searchKeys={['title', 'summary']} emptyMessage="Belum ada berita." />
      </div>

      <FormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Berita' : 'Tambah Berita'} onSubmit={handleSave} loading={saving} size="lg">
        <div className="space-y-5">
          <ImageUpload currentUrl={form.image_url} onUpload={(url) => set('image_url', url)} folder="news" label="Gambar Berita" />
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-1.5">Judul *</label>
            <input value={form.title} onChange={e => set('title', e.target.value)} placeholder="Judul berita..." className="w-full bg-slate-800 border border-slate-700 focus:border-primary-500 text-slate-200 placeholder-slate-500 rounded-xl px-4 py-2.5 text-sm outline-none transition-all" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-1.5">Ringkasan *</label>
            <textarea value={form.summary} onChange={e => set('summary', e.target.value)} rows={3} placeholder="Ringkasan singkat berita..." className="w-full bg-slate-800 border border-slate-700 focus:border-primary-500 text-slate-200 placeholder-slate-500 rounded-xl px-4 py-2.5 text-sm outline-none transition-all resize-none" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-1.5">Konten Lengkap (opsional)</label>
            <textarea value={form.content} onChange={e => set('content', e.target.value)} rows={5} placeholder="Isi lengkap artikel..." className="w-full bg-slate-800 border border-slate-700 focus:border-primary-500 text-slate-200 placeholder-slate-500 rounded-xl px-4 py-2.5 text-sm outline-none transition-all resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-1.5">Tanggal Terbit</label>
              <input type="date" value={form.published_at} onChange={e => set('published_at', e.target.value)} className="w-full bg-slate-800 border border-slate-700 focus:border-primary-500 text-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-1.5">Status</label>
              <select value={form.is_published ? 'true' : 'false'} onChange={e => set('is_published', e.target.value === 'true')} className="w-full bg-slate-800 border border-slate-700 focus:border-primary-500 text-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none transition-all">
                <option value="true">Publikasi</option>
                <option value="false">Draft</option>
              </select>
            </div>
          </div>
        </div>
      </FormModal>
    </div>
  );
}
