import { useCallback, useEffect, useReducer } from 'react'
import {
  contactReducer,
  initialContactState,
} from '../reducers/contactReducer'

export default function useContacts() {
  const [state, dispatch] = useReducer(
    contactReducer,
    initialContactState
  )

  const loadContacts = useCallback(async () => {
    dispatch({ type: 'LOAD_START' })

    try {
      const response = await fetch('/contacts.json')

      if (!response.ok) {
        throw new Error('Gagal mengambil data kontak.')
      }

      const data = await response.json()

      dispatch({
        type: 'LOAD_SUCCESS',
        payload: data,
      })
    } catch (error) {
      dispatch({
        type: 'LOAD_ERROR',
        payload: error.message || 'Terjadi kesalahan saat mengambil data.',
      })
    }
  }, [])

  useEffect(() => {
    loadContacts()
  }, [loadContacts])

  return {
    contacts: state.contacts,
    loading: state.loading,
    error: state.error,
    dispatch,
    retry: loadContacts,
  }
}
