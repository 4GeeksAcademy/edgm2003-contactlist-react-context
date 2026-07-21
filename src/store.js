export const initialStore = () => {
  return {
    contacts: [] // Inicia vacío, se llenará con la API
  };
};

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case 'set_contacts':
      return {
        ...store,
        contacts: action.payload
      };
    default:
      return store;
  }
}