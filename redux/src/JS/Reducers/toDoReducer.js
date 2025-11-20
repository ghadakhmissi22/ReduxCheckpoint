//import 
import { ADD_TASK, DELETE_TASK, TOGGLE_TASK, EDIT_TASK } from '../ActionType/toDoActionType'

//initialisation
const initialState = {
    //pour l'exemple on initialise avec 2 taches
    tasks: [
        { id: 1, description: "Aller au salle de sport ", isDone: false },
        { id: 2, description: "Faire les Checkpoints", isDone: false }
    ]
};
//pure function reducer
const toDoReducer = (state = initialState, action) => {
    switch (action.type) {
        case ADD_TASK:
            return { ...state, tasks: [...state.tasks, action.payload] }

        case DELETE_TASK:
            return { ...state, tasks: state.tasks.filter(t => t.id !== action.payload) }

        case TOGGLE_TASK:
            return {
                ...state,
                tasks: state.tasks.map(t => t.id === action.payload ? { ...t, isDone: !t.isDone } : t)
            }

        case EDIT_TASK:
            return {
                ...state,
                tasks: state.tasks.map(t => t.id === action.payload.id ? { ...t, description: action.payload.description } : t)
            }

        default:
            return state
    }
};

export default toDoReducer;
