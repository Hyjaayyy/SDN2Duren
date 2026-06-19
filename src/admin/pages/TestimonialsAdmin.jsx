import React, { useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAllTestimonials } from '../../hooks/useTestimonials';
import { useData } from '../../contexts/DataContext';
import DataTable from '../components/DataTable';
import FormModal from '../components/FormModal';
import ImageUpload from '../components/ImageUpload';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2 } from 'lucide-react';

const empty = { name: '', role: '', quote: '', avatar_url: '', sort_order: 0, is_active: true };

export default function TestimonialsAdmin() {
  const { data, loading, refetch } = useAllTestimonials();
  const { refreshEntity } = useData();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);

  function openCreate() { setEditing(null); setForm({ ...empty, sort_order: data.length + 1 }); setModalOpen(true); }
  function openEdit(row) { setEditing(row); setForm({ name: row.name, role: row.role, quote: row.quote, avatar_url: row.avatar_url || '', sort_order: row.sort_order, is_active: row.is_active }); setModalOpen(true); }
  function set(k, v) { setForm(f => ({ ...f, [k]: v })); }

  async function handleSave() {
    if (!form.name.trim() || !form.quote.trim()) { toast.error('Nama dan isi testimoni wajib diisi.'); return; }
    setSaving(true);
    console.log("TABLE:", "testimonials");
    console.log("PAYLOAD:", form);
    try {
      if (editing) {
        const { data: result, error } = await supabase.from('testimonials').update(form).eq('id', editing.id).select();
        console.log("RESULT:", result);
        console.log("ERROR:", error);
        if (error) {
          toast.error(error.message);
          throw error;
        }
        toast.success('Testimoni diperbarui!');
      }
      else {
        const { data: result, error } = await supabase.from('testimonials').insert(form).select();
        console.log("RESULT:", result);
        console.log("ERROR:", error);
        if (error) {
          toast.error(error.message);
          throw error;
        }
        toast.success('Testimoni ditambahkan!');
      }
      setModalOpen(false);
      refreshEntity('testimonials');
      refetch();
    } catch (e) {
      if (e.message && !e.message.includes('Testimoni')) {
        toast.error(e.message);
      }
    }
    finally { setSaving(false); }
  }

  async function handleDelete(id) {
    if (!window.confirm('Hapus testimoni ini?')) return;
    console.log("TABLE:", "testimonials");
    console.log("PAYLOAD:", { id });
    try {
      const { data: result, error } = await supabase.from('testimonials').delete().eq('id', id).select();
      console.log("RESULT:", result);
      console.log("ERROR:", error);
      if (error) {
        toast.error(error.message);
        throw error;
      }
      toast.success('Testimoni dihapus.');
      refreshEntity('testimonials');
      refetch();
    }
    catch (e) {
      if (e.message && !e.message.includes('Testimoni dihapus')) {
        toast.error(e.message);
      }
    }
  }

  const columns = [
    { key: 'avatar_url', label: 'Avatar', render: (url, row) => url
      ? <img src={url} alt={row.name} className="h-10 w-10 rounded-full object-cover" />
      : <div className="h-10 w-10 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold text-sm">{row.name?.charAt(0)}</div>
    },
    { key: 'name', label: 'Nama', sortable: true, render: (v, row) => <div><p className="font-semibold text-slate-200">{v}</p><p className="text-xs text-primary-400">{row.role}</p></div> },
    { key: 'quote', label: 'Testimoni', render: v => <span className="text-slate-400 text-xs line-clamp-2">"{v}"</span> },
    { key: 'is_active', label: 'Status', render: v => <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${v ? 'bg-emerald-500/15 text-emerald-400' : 'bg-slate-700 text-slate-400'}`}>{v ? 'Aktif' : 'Nonaktif'}</span> },
    { key: 'id', label: 'Aksi', render: (_, row) => (
      <div className="flex gap-2">
        <button onClick={() => openEdit(row)} className="p-1.5 text-slate-400 hover:text-primary-400 hover:bg-primary-400/10 rounded-lg transition-all"><Pencil className="h-4 w-4" /></button>
        <button onClick={() => handleDelete(row.id)} className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"><Trash2 className="h-4 w-4" /></button>
      </div>
    )},
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-extrabold text-white">Testimoni</h1><p className="text-slate-400 text-sm mt-1">{data.length} testimoni</p></div>
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-500 text-white font-bold rounded-xl text-sm transition-all shadow-lg shadow-primary-500/20"><Plus className="h-4 w-4" /> Tambah Testimoni</button>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6">
        <DataTable columns={columns} data={data} loading={loading} searchPlaceholder="Cari nama..." searchKeys={['name','role','quote']} emptyMessage="Belum ada testimoni." />
      </div>
      <FormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Testimoni' : 'Tambah Testimoni'} onSubmit={handleSave} loading={saving} size="md">
        <div className="space-y-5">
          <ImageUpload currentUrl={form.avatar_url} onUpload={url => set('avatar_url', url)} folder="avatars" label="Foto Avatar (opsional)" />
          <div><label className="block text-sm font-semibold text-slate-300 mb-1.5">Nama *</label><input value={form.name} onChange={e => set('name', e.target.value)} placeholder="Nama orang tua / siswa..." className="w-full bg-slate-800 border border-slate-700 focus:border-primary-500 text-slate-200 placeholder-slate-500 rounded-xl px-4 py-2.5 text-sm outline-none transition-all" /></div>
          <div><label className="block text-sm font-semibold text-slate-300 mb-1.5">Peran / Keterangan</label><input value={form.role} onChange={e => set('role', e.target.value)} placeholder="mis. Orang Tua Siswa Kelas 4" className="w-full bg-slate-800 border border-slate-700 focus:border-primary-500 text-slate-200 placeholder-slate-500 rounded-xl px-4 py-2.5 text-sm outline-none transition-all" /></div>
          <div><label className="block text-sm font-semibold text-slate-300 mb-1.5">Isi Testimoni *</label><textarea value={form.quote} onChange={e => set('quote', e.target.value)} rows={4} placeholder="Testimoni tentang sekolah..." className="w-full bg-slate-800 border border-slate-700 focus:border-primary-500 text-slate-200 placeholder-slate-500 rounded-xl px-4 py-2.5 text-sm outline-none transition-all resize-none" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-semibold text-slate-300 mb-1.5">Urutan</label><input type="number" min={1} value={form.sort_order} onChange={e => set('sort_order', Number(e.target.value))} className="w-full bg-slate-800 border border-slate-700 focus:border-primary-500 text-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none transition-all" /></div>
            <div><label className="block text-sm font-semibold text-slate-300 mb-1.5">Status</label><select value={form.is_active ? 'true' : 'false'} onChange={e => set('is_active', e.target.value === 'true')} className="w-full bg-slate-800 border border-slate-700 focus:border-primary-500 text-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none transition-all"><option value="true">Aktif</option><option value="false">Nonaktif</option></select></div>
          </div>
        </div>
      </FormModal>
    </div>
  );
}
