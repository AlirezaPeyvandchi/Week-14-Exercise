import styles from "./ContactItem.module.css";
import { useContacts } from "../context/ContactContext";

function ContactItem({
  data: { id, name, lastName, email, phone },
  openDeleteModalHandler,
}) {
  const { selectedContacts, isSelecting, selectHandler } = useContacts();
  return (
    <li className={styles.item}>
      {isSelecting && (
        <input
          type="checkbox"
          checked={selectedContacts.includes(id)}
          onChange={() => selectHandler(id)}
        />
      )}
      <p>
        {name} {lastName}
      </p>
      <p>
        <span>📪</span> {email}
      </p>
      <p>
        <span>📞</span> {phone}
      </p>
      <button onClick={() => openDeleteModalHandler(id)}>🗑</button>
    </li>
  );
}

export default ContactItem;
