export const initialContactState = {
  contacts: [],
  loading: true,
  error: null,
}

export function contactReducer(state, action) {
  switch (action.type) {
    case 'LOAD_START':
  return {
    ...state,
    loading: true,
    error: null,
  }
    case 'LOAD_SUCCESS':
      return {
        ...state,
        contacts: action.payload,
        loading: false,
        error: null,
      }

    case 'LOAD_ERROR':
      return {
        ...state,
        loading: false,
        error: action.payload,
      }

    case 'ADD_CONTACT':
      return {
        ...state,
        contacts: [...state.contacts, action.payload],
      }

    case 'EDIT_CONTACT':
      return {
        ...state,
        contacts: state.contacts.map((contact) =>
          contact.id === action.payload.id
            ? action.payload
            : contact
        ),
      }

    case 'DELETE_CONTACT':
      return {
        ...state,
        contacts: state.contacts.filter(
          (contact) => contact.id !== action.payload
        ),
      }

    default:
      return state
  }
}
