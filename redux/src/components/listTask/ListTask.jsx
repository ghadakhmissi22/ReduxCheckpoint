import React from 'react'
import { useSelector } from 'react-redux'
import Task from '../task/Task'
import './ListTask.css'

/**
 * Props:
 * - tasks: array of tasks [{id, description, isDone}, ...]
 * - filter: 'all' | 'done' | 'pending'
 * - onToggle(id)
 * - onEdit(id, newDescription)
 * - onDelete(id)
 */
// Composant pour afficher la liste des tâches avec filtrage
const ListTask = ({ tasks = [], filter = 'all', onToggle, onEdit, onDelete }) => {
    // Filtrage des tâches selon le filtre sélectionné
  const filtered = tasks.filter(t => {
    if (filter === 'done') return !!t.isDone
    if (filter === 'pending') return !t.isDone
    return true
  })
// Message si aucune tâche à afficher
  if (!filtered.length) {
    return <div className="empty-message">Aucune tâche à afficher.</div>
  }
// Affichage des tâches filtrées
  return (
    <div className="tasks-grid" role="list">
      {filtered.map((t) => (
        <Task key={t.id} task={t} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  )
}

export default ListTask