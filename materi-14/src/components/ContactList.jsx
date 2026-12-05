export default function ContactList({
  contacts,
  onEdit,
  onDelete,
}) {
  if (contacts.length === 0) {
    return (
      <section className="contact-list">
        <h2>Daftar Kontak</h2>
        <p className="empty-message">
          Belum ada kontak. Silakan tambahkan kontak baru.
        </p>
      </section>
    )
  }

  return (
    <section className="contact-list">
      <h2>Daftar Kontak ({contacts.length})</h2>

      <div className="contact-items">
        {contacts.map((contact) => (
          <article className="contact-card" key={contact.id}>
            <div className="contact-info">
              <h3>{contact.name}</h3>
              <p>{contact.email}</p>
              <span className="category">{contact.category}</span>
            </div>

            <div className="contact-actions">
              <button
                type="button"
                onClick={() => onEdit(contact)}
              >
                Edit
              </button>

              <button
                type="button"
                className="delete-button"
                onClick={() => onDelete(contact.id)}
              >
                Hapus
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
