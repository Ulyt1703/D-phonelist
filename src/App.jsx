import FormAdd from "./components/FormAdd.jsx"
import LastList from "./components/LastList.jsx"
import Filter from "./components/Filter"
import { useState, useEffect } from "react"
import "./App.css"

function App() {
    let [contacts, chooseContacts] = useState([])
    let [filter, chooseFilter] = useState("")

    useEffect(() => {
        let saved = localStorage.getItem("phonebook-contacts")
        if (saved) {
            chooseContacts(JSON.parse(saved))
        }
    }, [])

    let filteredContacts = contacts.filter((contact) =>
        contact.name.toLowerCase().includes(filter.toLowerCase())
    )

    return (
        <div className="phonebook-container">
            <h1 className="phonebook-title">Телефонна книга</h1>
            <FormAdd contacts={contacts} setContacts={chooseContacts} />
            <Filter value={filter} onChange={chooseFilter} />
            <LastList contacts={filteredContacts} setContacts={chooseContacts} />
        </div>
    )
}

export default App