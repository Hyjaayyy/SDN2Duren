import React, { useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAllFacilities } from '../../hooks/useFacilities';
import { useData } from '../../contexts/DataContext';
import DataTable from '../components/DataTable';
import FormModal from '../components/FormModal';
import ImageUpload from '../components/ImageUpload';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2 } from 'lucide-react';

const empty = { title: '', description: '', image_url: '', sort_order: 0, is_active: true };

export default function FacilitiesAdmin() {
  const { data, loading, refetch } = useAllFacilities();
  const { refreshEntity } = useData();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);

  function openCreate() { setEditing(null); setForm({ ...empty, sort_order: data.length + 1 }); setModalOpen(true); }
  function openEdit(row) { setEditing(row); setForm({ title: row.title, description: row.description, image_url: row.image_url || '', sort_order: row.sort_order, is_active: row.is_active }); setModalOpen(true); }
  function set(k, v) { setForm(f => ({ ...f, [k]: v })); }

  async function handleSave() {
    if (!form.title.trim() || !form.description.trim()) { toast.error('Nama dan deskripsi wajib diisi.'); return; }
    setSaving(true);
    console.log("TABLE:", "facilities");
    console.log("PAYLOAD:", form);
    try {
      if (editing) {
        const { data: result, error } = await supabase.from('facilities').update(form).eq('id', editing.id).select();
        console.log("RESULT:", result);
        console.log("ERROR:", error);
        if (error) {
          toast.error(error.message);
          throw error;
        }
        toast.success('Fasilitas diperbarui!');
      }
      else {
        const { data: result, error } = await supabase.from('facilities').insert(form).select();
        console.log("RESULT:", result);
        console.log("ERROR:", error);
        if (error) {
          toast.error(error.message);
          throw error;
        }
        toast.success('Fasilitas ditambahkan!');
      }
      setModalOpen(false);
      refreshEntity('facilities');
      refetch();
    } catch (e) {
      if (e.message && !e.message.includes('Fasilitas')) {
        toast.error(e.message);
      }
    }
    finally { setSaving(false); }
  }

  async function handleDelete(id) {
    if (!window.confirm('Hapus fasilitas ini?')) return;
    console.log("TABLE:", "facilities");
    console.log("PAYLOAD:", { id });
    try {
      const { data: result, error } = await supabase.from('facilities').delete().eq('id', id).select();
      console.log("RESULT:", result);
      console.log("ERROR:", error);
      if (error) {
        toast.error(error.message);
        throw error;
      }
      toast.success('Fasilitas dihapus.');
      refreshEntity('facilities');
      refetch();
    }
    catch (e) {
      if (e.message && !e.message.includes('Fasilitas dihapus')) {
        toast.error(e.message);
      }
    }
  }

  const columns = [
    { key: 'image_url', label: 'Gambar', render: url => url ? <img src={url} alt="" className="h-10 w-16 object-cover rounded-lg" /> : <div className="h-10 w-16 bg-slate-700 rounded-lg flex items-center justify-center text-slate-500 text-xs">No img</div> },
    { key: 'title', label: 'Nama Fasilitas', sortable: true, render: v => <span className="font-semibold text-slate-200">{v}</span> },
    { key: 'description', label: 'Deskripsi', render: v => <span className="text-slate-400 line-clamp-2 text-xs">{v}</span> },
    { key: 'sort_order', label: 'Urutan', sortable: true },
    { key: 'is_active', label: 'Aktif', render: v => <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${v ? 'bg-emerald-500/15 text-emerald-400' : 'bg-slate-700 text-slate-400'}`}>{v ? 'Aktif' : 'Nonaktif'}</span> },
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
        <div><h1 className="text-2xl font-extrabold text-white">Fasilitas</h1><p className="text-slate-400 text-sm mt-1">{data.length} fasilitas</p></div>
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-500 text-white font-bold rounded-xl text-sm transition-all shadow-lg shadow-primary-500/20"><Plus className="h-4 w-4" /> Tambah Fasilitas</button>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6">
        <DataTable columns={columns} data={data} loading={loading} searchPlaceholder="Cari fasilitas..." searchKeys={['title','description']} emptyMessage="Belum ada fasilitas." />
      </div>
      <FormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Fasilitas' : 'Tambah Fasilitas'} onSubmit={handleSave} loading={saving} size="lg">
        <div className="space-y-5">
          <ImageUpload currentUrl={form.image_url} onUpload={url => set('image_url', url)} folder="facilities" label="Foto Fasilitas" />
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-1.5">Nama Fasilitas *</label>
            <input value={form.title} onChange={e => set('title', e.target.value)} placeholder="Nama fasilitas..." className="w-full bg-slate-800 border border-slate-700 focus:border-primary-500 text-slate-200 placeholder-slate-500 rounded-xl px-4 py-2.5 text-sm outline-none transition-all" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-1.5">Deskripsi *</label>
            <textarea value={form.description} onChange={e => set('description', e.target.value)} rows={3} placeholder="Deskripsi fasilitas..." className="w-full bg-slate-800 border border-slate-700 focus:border-primary-500 text-slate-200 placeholder-slate-500 rounded-xl px-4 py-2.5 text-sm outline-none transition-all resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-semibold text-slate-300 mb-1.5">Urutan</label><input type="number" min={1} value={form.sort_order} onChange={e => set('sort_order', Number(e.target.value))} className="w-full bg-slate-800 border border-slate-700 focus:border-primary-500 text-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none transition-all" /></div>
            <div><label className="block text-sm font-semibold text-slate-300 mb-1.5">Status</label><select value={form.is_active ? 'true' : 'false'} onChange={e => set('is_active', e.target.value === 'true')} className="w-full bg-slate-800 border border-slate-700 focus:border-primary-500 text-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none transition-all"><option value="true">Aktif</option><option value="false">Nonaktif</option></select></div>
          </div>
        </div>
      </FormModal>
    </div>
  );
}
