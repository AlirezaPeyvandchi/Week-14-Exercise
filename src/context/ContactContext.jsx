/* eslint-disable react-refresh/only-export-components */

import { createContext, useContext, useState, useEffect } from "react";
const ContactContext = createContext();

export const ContactProvider = ({ children }) => {
  const [contacts, setContacts] = useState(() => {
    const savedContacts = localStorage.getItem("contacts");
    return JSON.parse(savedContacts) || [];
  });
  const [selectedContacts, setSelectedContacts] = useState([]);
  const [isSelecting, setIsSelecting] = useState(false);
  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  const selectHandler = (id) => {
    setSelectedContacts((selectedContacts) => {
      if (selectedContacts.includes(id)) {
        return selectedContacts.filter((contactId) => contactId !== id);
      } else {
        return [...selectedContacts, id];
      }
    });
  };

  const startSelectingHandler = () => {
    setIsSelecting(true);
  };

  const cancelSelectingHandler = () => {
    setIsSelecting(false);
    setSelectedContacts([]);
  };

  return (
    <ContactContext.Provider
      value={{
        contacts,
        setContacts,
        selectedContacts,
        setSelectedContacts,
        isSelecting,
        selectHandler,
        startSelectingHandler,
        cancelSelectingHandler,
      }}
    >
      {children}
    </ContactContext.Provider>
  );
};

export const useContacts = () => useContext(ContactContext);
