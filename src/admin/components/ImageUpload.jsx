import React, { useRef, useState } from 'react';
import { supabase } from '../../lib/supabase';
import toast from 'react-hot-toast';
import { Upload, X, Image as ImageIcon, Loader2 } from 'lucide-react';

const BUCKET = 'school-assets';
const MAX_SIZE_MB = 5;

export default function ImageUpload({
  currentUrl = '',
  onUpload,         // callback(url: string)
  folder = 'general',
  label = 'Gambar',
}) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(currentUrl);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);

  async function handleFile(file) {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('Hanya file gambar yang diperbolehkan (JPG, PNG, WebP, GIF).');
      return;
    }
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      toast.error(`Ukuran file maksimal ${MAX_SIZE_MB}MB.`);
      return;
    }

    setUploading(true);
    try {
      const ext = file.name.split('.').pop();
      const filename = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from(BUCKET)
        .upload(filename, file, { upsert: false });

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from(BUCKET).getPublicUrl(filename);
      const publicUrl = data.publicUrl;

      setPreview(publicUrl);
      onUpload(publicUrl);
      toast.success('Gambar berhasil diunggah!');
    } catch (err) {
      toast.error(`Upload gagal: ${err.message || 'Periksa bucket policy Supabase Storage.'}`);
    } finally {
      setUploading(false);
    }
  }

  function handleInputChange(e) { handleFile(e.target.files?.[0]); }
  function handleDrop(e) {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files?.[0]);
  }

  function clearImage() {
    setPreview('');
    onUpload('');
    if (inputRef.current) inputRef.current.value = '';
  }

  return (
    <div className="space-y-3">
      <label className="block text-sm font-semibold text-slate-300">{label}</label>

      {/* Preview */}
      {preview ? (
        <div className="relative group rounded-2xl overflow-hidden border border-slate-700 aspect-video bg-slate-800">
          <img src={preview} alt="Preview" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-xl text-sm font-semibold hover:bg-white/30 transition-all"
            >
              <Upload className="h-4 w-4" />
              Ganti
            </button>
            <button
              type="button"
              onClick={clearImage}
              className="flex items-center gap-2 px-4 py-2 bg-red-500/30 backdrop-blur-sm text-red-300 rounded-xl text-sm font-semibold hover:bg-red-500/50 transition-all"
            >
              <X className="h-4 w-4" />
              Hapus
            </button>
          </div>
        </div>
      ) : (
        /* Drop zone */
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => !uploading && inputRef.current?.click()}
          className={`relative flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed cursor-pointer transition-all duration-200 p-8 ${
            dragOver
              ? 'border-primary-500 bg-primary-500/10'
              : 'border-slate-700 hover:border-primary-600 hover:bg-primary-600/5 bg-slate-800/40'
          }`}
        >
          {uploading ? (
            <Loader2 className="h-8 w-8 text-primary-400 animate-spin" />
          ) : (
            <ImageIcon className={`h-8 w-8 ${dragOver ? 'text-primary-400' : 'text-slate-500'}`} />
          )}
          <div className="text-center">
            <p className="text-sm font-semibold text-slate-300">
              {uploading ? 'Mengunggah...' : 'Klik atau seret gambar ke sini'}
            </p>
            <p className="text-xs text-slate-500 mt-1">JPG, PNG, WebP — Maks. {MAX_SIZE_MB}MB</p>
          </div>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleInputChange}
        className="sr-only"
      />

      {/* URL manual input */}
      <div>
        <label className="block text-xs text-slate-500 mb-1.5">Atau masukkan URL gambar</label>
        <input
          type="url"
          value={preview}
          onChange={(e) => { setPreview(e.target.value); onUpload(e.target.value); }}
          placeholder="https://..."
          className="w-full bg-slate-800 border border-slate-700 focus:border-primary-500 focus:ring-1 focus:ring-primary-500/30 text-slate-300 placeholder-slate-600 rounded-xl px-4 py-2.5 text-sm outline-none transition-all"
        />
      </div>
    </div>
  );
}
