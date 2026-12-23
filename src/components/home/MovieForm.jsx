import { useState } from "react";
import { categories, colors } from "../../data/categories";
import Button from "../ui/Button";

const empty = { title: "", category: categories[0].key, rating: "", image: "" };

// Dipakai untuk tambah film (movie kosong) dan ubah film (movie terisi)
export default function MovieForm({ movie, onSubmit, onCancel }) {
  const [form, setForm] = useState(movie ? { ...empty, ...movie } : empty);
  const [saving, setSaving] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;

    setSaving(true);
    const ok = await onSubmit({
      ...form,
      title: form.title.trim(),
      rating: Number(form.rating) || 0,
      color: form.color || colors[Math.floor(Math.random() * colors.length)],
    });
    setSaving(false);
    if (ok && !movie) setForm(empty);
  };

  return (
    <form className="movie-form" onSubmit={submit}>
      <h2>{movie ? "Ubah Film" : "Tambah Film"}</h2>
      <input name="title" value={form.title} onChange={change} placeholder="Judul film" required />
      <select name="category" value={form.category} onChange={change}>
        {categories.map((c) => (
          <option key={c.key} value={c.key}>{c.title}</option>
        ))}
      </select>
      <input name="rating" type="number" min="0" max="5" step="0.1" value={form.rating} onChange={change} placeholder="Rating (0-5)" />
      <input name="image" type="text" value={form.image || ""} onChange={change} placeholder="URL poster (opsional)" />
      <div className="movie-form__actions">
        <Button type="submit" disabled={saving}>{saving ? "Menyimpan..." : "Simpan"}</Button>
        {movie && <Button type="button" variant="ghost" onClick={onCancel}>Batal</Button>}
      </div>
    </form>
  );
}
