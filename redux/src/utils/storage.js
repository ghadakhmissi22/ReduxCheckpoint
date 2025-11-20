// redux/src/utils/storage.js
export const loadTasks = (key = 'todo.tasks') => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : []
  } catch (e) {
    console.error('loadTasks error', e)
    return []
  }
}
// Sauvegarde des tâches dans le localStorage
export const saveTasks = (tasks, key = 'todo.tasks') => {
  try {
    localStorage.setItem(key, JSON.stringify(tasks))
  } catch (e) {
    console.error('saveTasks error', e)
  }
}