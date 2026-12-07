import { useContacts } from "../context/ContactContext";
import ContactItem from "./ContactItem";

import styles from "./ContactsList.module.css";

function ContactsList({ openDeleteModalHandler }) {
  const { contacts } = useContacts();

  return (
    <div className={styles.container}>
      <h3>ContactsList</h3>
      {contacts.length ? (
        <ul className={styles.contacts}>
          {contacts.map((contact) => (
            <ContactItem
              key={contact.id}
              data={contact}
              openDeleteModalHandler={openDeleteModalHandler}
            />
          ))}
        </ul>
      ) : (
        <p className={styles.message}>No Contacts Yet !</p>
      )}
    </div>
  );
}

export default ContactsList;
