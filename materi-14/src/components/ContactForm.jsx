import { useEffect, useState } from 'react'

const initialForm = {
  name: '',
  email: '',
  category: 'Teman',
}

export default function ContactForm({
  onSubmit,
  editingContact,
  onCancelEdit,
}) {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (editingContact) {
      setForm({
        name: editingContact.name,
        email: editingContact.email,
        category: editingContact.category,
      })
    } else {
      setForm(initialForm)
    }

    setErrors({})
  }, [editingContact])

  function handleChange(event) {
    const { name, value } = event.target

    setForm((current) => ({
      ...current,
      [name]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const newErrors = {}

    if (!form.name.trim()) {
      newErrors.name = 'Nama wajib diisi.'
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Masukkan alamat email yang valid.'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) return

    onSubmit({
      name: form.name.trim(),
      email: form.email.trim(),
      category: form.category,
    })

    if (!editingContact) {
      setForm(initialForm)
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <h2>{editingContact ? 'Edit Kontak' : 'Tambah Kontak'}</h2>

      <label htmlFor="name">Nama</label>
      <input
        id="name"
        name="name"
        type="text"
        placeholder="Masukkan nama"
        value={form.name}
        onChange={handleChange}
      />
      {errors.name && <p className="error">{errors.name}</p>}

      <label htmlFor="email">Email</label>
      <input
        id="email"
        name="email"
        type="email"
        placeholder="contoh@email.com"
        value={form.email}
        onChange={handleChange}
      />
      {errors.email && <p className="error">{errors.email}</p>}

      <label htmlFor="category">Kategori</label>
      <select
        id="category"
        name="category"
        value={form.category}
        onChange={handleChange}
      >
        <option value="Teman">Teman</option>
        <option value="Keluarga">Keluarga</option>
        <option value="Kerja">Kerja</option>
      </select>

      <div className="form-actions">
        <button type="submit">
          {editingContact ? 'Simpan Perubahan' : 'Tambah Kontak'}
        </button>

        {editingContact && (
          <button type="button" onClick={onCancelEdit}>
            Batal
          </button>
        )}
      </div>
    </form>
  )
}
