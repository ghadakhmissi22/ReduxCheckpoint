import React, { useState } from 'react'
import './AddTask.css'

/**
 * Props:
 * - onAdd(task) : function to add a task object { id, description, isDone }
 */
// Composant pour ajouter une nouvelle tâche
export default function AddTask({ onAdd }) {
  const [description, setDescription] = useState('')
// Gestion de la soumission du formulaire
  const handleSubmit = (e) => {
    e.preventDefault()
    const desc = description.trim()
    if (!desc) return
    const newTask = { id: Date.now(), description: desc, isDone: false }
    onAdd(newTask)
    setDescription('')
  }

  return (
    // Formulaire d'ajout de tâche
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        className="input"
        type="text"
        placeholder="Nouvelle tâche..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        aria-label="Description de la tâche"
      />
      <button className="add-btn" type="submit">Ajouter</button>
    </form>
  )
}