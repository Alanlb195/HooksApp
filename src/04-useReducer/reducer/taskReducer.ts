import * as z from "zod";

interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

interface TaskState {
    todos: Todo[];
    length: number;
    completed: number;
    pending: number;
}

export type TaskAction =
    | { type: 'ADD_TODO'; payload: string }
    | { type: 'DELETE_TODO'; payload: number }
    | { type: 'TOGGLE_TODO'; payload: number }


const TodoSchema = z.object({
    id: z.number(),
    text: z.string(),
    completed: z.boolean(),
});


const TaskStateSchema = z.object({
    todos: z.array(TodoSchema),
    length: z.number(),
    completed: z.number(),
    pending: z.number(),
})

export const getTasksInitialState = (): TaskState => {

    const localStorageState = localStorage.getItem('tasks-state');

    if (!localStorageState) {
        return {
            todos: [],
            completed: 0,
            pending: 0,
            length: 0,
        }
    }
    // ! El usuario pudo haber manipulado si no hay validaciones
    const result = TaskStateSchema.safeParse(JSON.parse(localStorageState));

    if (result.error) {
        console.log(result.error);
        return {
            todos: [],
            completed: 0,
            pending: 0,
            length: 0,
        }
    }

    return result.data;
}

export const taskReducer = (state: TaskState, action: TaskAction): TaskState => {
    switch (action.type) {
        case 'ADD_TODO': {
            const newTodo: Todo = {
                id: Date.now(),
                text: action.payload.trim(),
                completed: false,
            }
            // ! No hacer modificaciones ni mutaciones al estado, regresar un nuevo estado
            // state.todos.push(newTodo);

            return {
                ...state,
                todos: [...state.todos, newTodo],
                length: state.todos.length + 1,
                pending: state.pending + 1
            }
        }

        case 'DELETE_TODO': {

            const updatedTodos = state.todos.filter(todo => todo.id !== action.payload);

            const completedTodos = updatedTodos.filter(todo => todo.completed).length;

            const pendingTodos = updatedTodos.length - completedTodos;

            return {
                ...state,
                todos: updatedTodos,
                length: updatedTodos.length,
                completed: completedTodos,
                pending: pendingTodos,
            }
        }

        case 'TOGGLE_TODO': {
            const updatedTodos = state.todos.map(todo => {
                if (todo.id === action.payload) {
                    return { ...todo, completed: !todo.completed };
                }
                return todo;
            });
            const completedTodos = updatedTodos.filter(todo => todo.completed).length;
            const pendingTodos = updatedTodos.length - completedTodos;

            return {
                ...state,
                todos: updatedTodos,
                completed: completedTodos,
                pending: pendingTodos,
            }
        }

        default:
            return state;
    }
}