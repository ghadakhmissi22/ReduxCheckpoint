import { ADD_TASK, DELETE_TASK, TOGGLE_TASK, EDIT_TASK } from '../ActionType/toDoActionType'

export const addTask = (newTask) => ({ type: ADD_TASK, payload: newTask })
export const deleteTask = (id) => ({ type: DELETE_TASK, payload: id })
export const toggleTask = (id) => ({ type: TOGGLE_TASK, payload: id })
export const editTask = (id, description) => ({ type: EDIT_TASK, payload: { id, description } })