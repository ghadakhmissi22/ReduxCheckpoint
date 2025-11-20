import React from 'react'
import './Task.css'

/**
 * Props:
 * - task : { id, description, isDone }
 * - onToggle(id)
 * - onEdit(id, newDescription)
 * - onDelete(id)
 */
// Composant pour afficher une tâche individuelle
export default function Task({ task, onToggle, onEdit, onDelete }) {
  const handleEdit = () => {
    const val = window.prompt('Modifier la tâche', task.description)
    if (val !== null) {
      const trimmed = val.trim()
      if (trimmed) {
        onEdit(task.id, trimmed) // <-- envoyer seulement la nouvelle description
      }
    }
  }
// Rendu de la carte de tâche
  return (
    <article className="task-card" aria-labelledby={`task-${task.id}`}>
      <div className="task-top">
        <button
          type="button"
          className={`checkbox ${task.isDone ? 'checked' : ''}`}
          onClick={() => onToggle(task.id)}
          aria-label={task.isDone ? 'Marquer non fait' : 'Marquer fait'}
        >
          {task.isDone ? '✓' : ''}
        </button>

        <div id={`task-${task.id}`} className={`title-line ${task.isDone ? 'done' : ''}`}>
          {task.description}
        </div>
      </div>

      <div className="actions">
        <button type="button" className="action edit" onClick={handleEdit}>Modifier</button>
        <button
          type="button"
          className="action delete"
          onClick={() => {
            if (window.confirm('Supprimer cette tâche ?')) onDelete(task.id)
          }}
        >
          Supprimer
        </button>
      </div>
    </article>
  )
}