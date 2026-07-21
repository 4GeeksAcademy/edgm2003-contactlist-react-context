const AGENDA_SLUG = "edgm2003";
const BASE_URL = `https://playground.4geeks.com/contact/agendas/${AGENDA_SLUG}`;

export const getContacts = async (dispatch) => {
  try {
    const response = await fetch(`${BASE_URL}/contacts`);
    
    if (response.status === 404) {
      await createAgenda();
      return;
    }

    if (response.ok) {
      const data = await response.json();
      dispatch({
        type: "set_contacts",
        payload: data.contacts
      });
    }
  } catch (error) {
    console.error("Error al obtener los contactos:", error);
  }
};

const createAgenda = async () => {
  try {
    const response = await fetch(BASE_URL, {
      method: "POST"
    });
    if (response.ok) {
      console.log("Agenda creada exitosamente");
    }
  } catch (error) {
    console.error("Error al crear la agenda:", error);
  }
};

export const createContact = async (contactData, dispatch, navigate) => {
  try {
    const response = await fetch(`${BASE_URL}/contacts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(contactData)
    });

    if (response.ok) {
      await getContacts(dispatch);
      navigate("/");
    }
  } catch (error) {
    console.error("Error al crear el contacto:", error);
  }
};

export const deleteContact = async (contactId, dispatch) => {
  try {
    const response = await fetch(`${BASE_URL}/contacts/${contactId}`, {
      method: "DELETE"
    });

    if (response.ok) {
      await getContacts(dispatch);
    }
  } catch (error) {
    console.error("Error al eliminar el contacto:", error);
  }
};