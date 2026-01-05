import React from "react"

function Filter({ value, onChange }) {
    return (
        <input
            type="text"
            placeholder="Пошук"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="filter"
        />
    )
}

export default Filter