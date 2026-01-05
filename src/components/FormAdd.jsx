import React, { useState } from "react"
import { nanoid } from "nanoid"

function FormAdd({ contacts, setContacts }) {
    let [name, chooseName] = useState("")
    let [number, chooseNumber] = useState("")

    let FinishSubmit = (event) => {
        event.preventDefault()

        let exists = contacts.some(
            (contact) => contact.name.toLowerCase() === name.toLowerCase()
        )
        if (exists) {
            alert(`${name} вже є в контактах.`)
            return
        }

        let newContact = {
            id: nanoid(),
            name,
            number,
        }

        let updated = [...contacts, newContact]
        setContacts(updated)
        localStorage.setItem("phonebook-contacts", JSON.stringify(updated))

        chooseName("")
        chooseNumber("")
    }

    return (
        <form onSubmit={FinishSubmit} className="form">
            <input
                type="text"
                placeholder="Ім'я"
                value={name}
                onChange={(e) => chooseName(e.target.value)}
                required
            />
            <input
                type="tel"
                placeholder="Номер"
                value={number}
                onChange={(e) => chooseNumber(e.target.value)}
                required
            />
            <button type="submit">Додати контакт</button>
        </form>
    )
}

export default FormAdd
