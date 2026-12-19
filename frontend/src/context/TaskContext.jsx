
import {
    createContext,
    useCallback,
    useReducer,
    useRef
} from 'react';

import taskService from '../services/taskService';
import useAuth from '../hooks/useAuth';

const TaskContext = createContext();

const initialState = {
    tasks: [],
    loading: false,
    error: '',
    hasFetched: false
};

function taskReducer(state, action) {
    switch (action.type) {
        case 'SET_TASKS':
            return {
                ...state,
                tasks: action.payload,
                hasFetched: true,
                error: ''
            };

        case 'ADD_TASK':
            return {
                ...state,
                tasks: [action.payload, ...state.tasks]
            };

        case 'UPDATE_TASK':
            return {
                ...state,
                tasks: state.tasks.map(task =>
                    task._id === action.payload._id
                        ? action.payload
                        : task
                )
            };

        case 'DELETE_TASK':
            return {
                ...state,
                tasks: state.tasks.filter(
                    task => task._id !== action.payload
                )
            };

        case 'SET_LOADING':
            return {
                ...state,
                loading: action.payload
            };

        case 'SET_ERROR':
            return {
                ...state,
                error: action.payload
            };

        case 'CLEAR_ERROR':
            return {
                ...state,
                error: ''
            };

        case 'RESET_TASKS':
            return initialState;

        default:
            return state;
    }
}

function getErrorMessage(error, fallback) {
    return error.response?.data?.message || fallback;
}

function TaskStateProvider({ children, user }) {
    const [state, dispatch] = useReducer(taskReducer, initialState);

    const hasFetchedRef = useRef(false);
    const requestRef = useRef(false);

    const fetchTasks = useCallback(async () => {
        if (!user || hasFetchedRef.current || requestRef.current) {
            return;
        }

        requestRef.current = true;

        dispatch({
            type: 'SET_LOADING',
            payload: true
        });

        dispatch({
            type: 'CLEAR_ERROR'
        });

        try {
            const response = await taskService.getTasks();

            dispatch({
                type: 'SET_TASKS',
                payload: response.data
            });

            hasFetchedRef.current = true;
        } catch (error) {
            dispatch({
                type: 'SET_ERROR',
                payload: getErrorMessage(
                    error,
                    'Failed to load tasks.'
                )
            });
        } finally {
            requestRef.current = false;

            dispatch({
                type: 'SET_LOADING',
                payload: false
            });
        }
    }, [user]);

    const addTask = async (taskData) => {
        const response = await taskService.createTask(taskData);

        dispatch({
            type: 'ADD_TASK',
            payload: response.data
        });

        return response.data;
    };

    const editTask = async (id, taskData) => {
        const response = await taskService.updateTask(id, taskData);

        dispatch({
            type: 'UPDATE_TASK',
            payload: response.data
        });

        return response.data;
    };

    const removeTask = async (id) => {
        await taskService.deleteTask(id);

        dispatch({
            type: 'DELETE_TASK',
            payload: id
        });
    };

    const value = {
        ...state,
        fetchTasks,
        addTask,
        editTask,
        removeTask
    };

    return (
        <TaskContext.Provider value={value}>
            {children}
        </TaskContext.Provider>
    );
}

export function TaskProvider({ children }) {
    const { user } = useAuth();

    return (
        <TaskStateProvider
            key={user?._id || 'guest'}
            user={user}
        >
            {children}
        </TaskStateProvider>
    );
}

export default TaskContext;
