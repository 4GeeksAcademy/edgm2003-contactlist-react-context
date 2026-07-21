// src/pages/Home.jsx
import React, { useEffect } from 'react';
import useGlobalReducer from '../hooks/useGlobalReducer';
import { ContactCard } from '../components/ContactCard';
import { Link } from 'react-router-dom';
import { getContacts } from '../actions';

export const Home = () => {
  const { store, dispatch } = useGlobalReducer();

  useEffect(() => {
    getContacts(dispatch);
  }, []);

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1>LISTA DE CONTACTOS</h1>
        <Link to="/add-contact" className="btn btn-success">
          AGREGAR CONTACTO
        </Link>
      </div>

      <ul className="list-group">
        {store.contacts && store.contacts.length > 0 ? (
          store.contacts.map((contact) => (
            <ContactCard key={contact.id} contact={contact} />
          ))
        ) : (
          <li className="list-group-item text-center text-muted p-4">
            SIN CONTACTOS.
          </li>
        )}
      </ul>
    </div>
  );
};