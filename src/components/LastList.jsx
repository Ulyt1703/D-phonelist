import React from "react"

function LastList({ contacts, setContacts }) {
    let deleteContact = (id) => {
        let updated = contacts.filter((contact) => contact.id !== id)
        setContacts(updated)
        localStorage.setItem("phonebook-contacts", JSON.stringify(updated))
    }

    return (
        <ul className="list">
            {contacts.map(({ id, name, number }) => (
                <li key={id} className="list-item">
                    <span>{name}: {number}</span>
                    <button onClick={() => deleteContact(id)}>Видалити</button>
                </li>
            ))}
        </ul>
    )
}

export default LastList