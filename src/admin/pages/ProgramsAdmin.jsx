import React, { useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAllPrograms } from '../../hooks/usePrograms';
import { useData } from '../../contexts/DataContext';
import DataTable from '../components/DataTable';
import FormModal from '../components/FormModal';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { BookOpen, Globe, Laptop, Palette, Music, Dumbbell, Microscope, Star, Heart, Zap } from 'lucide-react';

const ICONS = ['BookOpen','Globe','Laptop','Palette','Music','Dumbbell','Microscope','Star','Heart','Zap'];
const iconMap = { BookOpen, Globe, Laptop, Palette, Music, Dumbbell, Microscope, Star, Heart, Zap };
const empty = { title: '', description: '', icon_name: 'BookOpen', sort_order: 0, is_active: true };

export default function ProgramsAdmin() {
  const { data, loading, refetch } = useAllPrograms();
  const { refreshEntity } = useData();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);

  function openCreate() { setEditing(null); setForm({ ...empty, sort_order: data.length + 1 }); setModalOpen(true); }
  function openEdit(row) { setEditing(row); setForm({ title: row.title, description: row.description, icon_name: row.icon_name, sort_order: row.sort_order, is_active: row.is_active }); setModalOpen(true); }
  function set(k, v) { setForm(f => ({ ...f, [k]: v })); }

  async function handleSave() {
    if (!form.title.trim() || !form.description.trim()) { toast.error('Nama dan deskripsi wajib diisi.'); return; }
    setSaving(true);
    console.log("TABLE:", "programs");
    console.log("PAYLOAD:", form);
    try {
      if (editing) {
        const { data: result, error } = await supabase.from('programs').update(form).eq('id', editing.id).select();
        console.log("RESULT:", result);
        console.log("ERROR:", error);
        if (error) {
          toast.error(error.message);
          throw error;
        }
        toast.success('Program berhasil diperbarui!');
      } else {
        const { data: result, error } = await supabase.from('programs').insert(form).select();
        console.log("RESULT:", result);
        console.log("ERROR:", error);
        if (error) {
          toast.error(error.message);
          throw error;
        }
        toast.success('Program berhasil ditambahkan!');
      }
      setModalOpen(false);
      refreshEntity('programs');
      refetch();
    } catch (e) {
      if (e.message && !e.message.includes('berhasil')) {
        toast.error(e.message);
      }
    }
    finally { setSaving(false); }
  }

  async function handleDelete(id) {
    if (!window.confirm('Hapus program ini?')) return;
    console.log("TABLE:", "programs");
    console.log("PAYLOAD:", { id });
    try {
      const { data: result, error } = await supabase.from('programs').delete().eq('id', id).select();
      console.log("RESULT:", result);
      console.log("ERROR:", error);
      if (error) {
        toast.error(error.message);
        throw error;
      }
      toast.success('Program dihapus.');
      refreshEntity('programs');
      refetch();
    } catch (e) {
      if (e.message && !e.message.includes('Program dihapus')) {
        toast.error(e.message);
      }
    }
  }

  const columns = [
    { key: 'icon_name', label: 'Icon', render: (name) => {
      const Icon = iconMap[name] || BookOpen;
      return <div className="p-2 bg-primary-600/10 text-primary-400 rounded-xl w-fit"><Icon className="h-5 w-5" /></div>;
    }},
    { key: 'title', label: 'Nama Program', sortable: true, render: v => <span className="font-semibold text-slate-200">{v}</span> },
    { key: 'description', label: 'Deskripsi', render: v => <span className="text-slate-400 line-clamp-2">{v}</span> },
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
        <div><h1 className="text-2xl font-extrabold text-white">Program Unggulan</h1><p className="text-slate-400 text-sm mt-1">{data.length} program</p></div>
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-500 text-white font-bold rounded-xl text-sm transition-all shadow-lg shadow-primary-500/20"><Plus className="h-4 w-4" /> Tambah Program</button>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6">
        <DataTable columns={columns} data={data} loading={loading} searchPlaceholder="Cari program..." searchKeys={['title','description']} emptyMessage="Belum ada program." />
      </div>

      <FormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Program' : 'Tambah Program'} onSubmit={handleSave} loading={saving}>
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-1.5">Nama Program *</label>
            <input value={form.title} onChange={e => set('title', e.target.value)} placeholder="Nama program..." className="w-full bg-slate-800 border border-slate-700 focus:border-primary-500 text-slate-200 placeholder-slate-500 rounded-xl px-4 py-2.5 text-sm outline-none transition-all" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-1.5">Deskripsi *</label>
            <textarea value={form.description} onChange={e => set('description', e.target.value)} rows={3} placeholder="Deskripsi singkat program..." className="w-full bg-slate-800 border border-slate-700 focus:border-primary-500 text-slate-200 placeholder-slate-500 rounded-xl px-4 py-2.5 text-sm outline-none transition-all resize-none" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">Icon</label>
            <div className="grid grid-cols-5 gap-2">
              {ICONS.map(name => {
                const Icon = iconMap[name];
                return (
                  <button key={name} type="button" onClick={() => set('icon_name', name)}
                    className={`p-3 rounded-xl flex items-center justify-center transition-all ${form.icon_name === name ? 'bg-primary-600 text-white border-2 border-primary-400' : 'bg-slate-800 text-slate-400 hover:text-primary-400 hover:bg-slate-700 border-2 border-transparent'}`}>
                    <Icon className="h-5 w-5" />
                  </button>
                );
              })}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-1.5">Urutan</label>
              <input type="number" min={1} value={form.sort_order} onChange={e => set('sort_order', Number(e.target.value))} className="w-full bg-slate-800 border border-slate-700 focus:border-primary-500 text-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-1.5">Status</label>
              <select value={form.is_active ? 'true' : 'false'} onChange={e => set('is_active', e.target.value === 'true')} className="w-full bg-slate-800 border border-slate-700 focus:border-primary-500 text-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none transition-all">
                <option value="true">Aktif</option><option value="false">Nonaktif</option>
              </select>
            </div>
          </div>
        </div>
      </FormModal>
    </div>
  );
}
