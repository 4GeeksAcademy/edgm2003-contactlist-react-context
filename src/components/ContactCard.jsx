import React from 'react';
import useGlobalReducer from '../hooks/useGlobalReducer';
import { Link } from 'react-router-dom';
import { deleteContact } from '../actions';

export const ContactCard = ({ contact }) => {
  const { dispatch } = useGlobalReducer();

  const handleDelete = () => {
    deleteContact(contact.id, dispatch);
  };

  return (
    <li className="list-group-item p-3">
      <div className="row align-items-center">
        <div className="col-md-2 text-center">
          <img
            src="https://picsum.photos/200"
            alt="Contact"
            className="rounded-circle img-fluid"
            style={{ width: "80px", height: "80px", objectFit: "cover" }}
          />
        </div>

        <div className="col-md-7">
          <h5 className="mb-2">{contact.name}</h5>
          <p className="mb-1 text-muted">
            <i className="fas me-2">📍</i>{contact.address}
          </p>
          <p className="mb-1 text-muted">
            <i className="fas me-2">📞</i>{contact.phone}
          </p>
          <p className="mb-0 text-muted">
            <i className="fas me-2">✉️</i>{contact.email}
          </p>
        </div>

        <div className="col-md-3 text-end">
          <Link to={`/edit-contact/${contact.id}`} className="btn btn-outline-primary btn-sm me-2">
            ACTUALIZAR
          </Link>
          <button className="btn btn-outline-danger btn-sm" onClick={handleDelete}>
            BORRAR
          </button>
        </div>
      </div>
    </li>
  );
};