import { useState } from 'react'
import './App.css'

import useContacts from './hooks/useContacts'
import { useTheme } from './context/ThemeContext'

import Header from './components/Header'
import ContactForm from './components/ContactForm'
import ContactList from './components/ContactList'

function AppContent() {
  const { contacts, loading, error, dispatch, retry } = useContacts()
  const { theme } = useTheme()
  const [editingContact, setEditingContact] = useState(null)

  function handleSubmit(formData) {
    if (editingContact) {
      dispatch({
        type: 'EDIT_CONTACT',
        payload: {
          ...formData,
          id: editingContact.id,
        },
      })

      setEditingContact(null)
    } else {
      const newId =
        contacts.length > 0
          ? Math.max(...contacts.map((contact) => contact.id)) + 1
          : 1

      dispatch({
        type: 'ADD_CONTACT',
        payload: {
          ...formData,
          id: newId,
        },
      })
    }
  }

  function handleDelete(id) {
    dispatch({
      type: 'DELETE_CONTACT',
      payload: id,
    })

    if (editingContact?.id === id) {
      setEditingContact(null)
    }
  }

  return (
    <main className={`app-container ${theme}`}>
      <Header />

      <div className="content">
        <ContactForm
          onSubmit={handleSubmit}
          editingContact={editingContact}
          onCancelEdit={() => setEditingContact(null)}
        />

        <section className="list-section">
          {loading && (
            <p className="status-message">Memuat data kontak...</p>
          )}

          {error && (
            <div className="error-box">
              <p>{error}</p>
              <button type="button" onClick={retry}>
                Coba Lagi
              </button>
            </div>
          )}

          {!loading && !error && (
            <ContactList
              contacts={contacts}
              onEdit={setEditingContact}
              onDelete={handleDelete}
            />
          )}
        </section>
      </div>
    </main>
  )
}

export default function App() {
  return <AppContent />
}
