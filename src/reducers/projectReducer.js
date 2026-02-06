import {
    PROJECT_LIST_REQUEST,
    PROJECT_LIST_SUCCESS,
    PROJECT_LIST_FAIL,
    PROJECT_DETAIL_REQUEST,
    PROJECT_DETAIL_SUCCESS,
    PROJECT_DETAIL_FAIL,
    PROJECT_CREATE_REQUEST,
    PROJECT_CREATE_SUCCESS,
    PROJECT_CREATE_FAIL,
    PROJECT_CREATE_RESET,
    TASK_CREATE_REQUEST,
    TASK_CREATE_SUCCESS,
    TASK_CREATE_FAIL,
    TASK_CREATE_RESET
} from '../constants/projectConstants'

export const projectListReducer = (state = { projects: [] }, action) => {
    switch (action.type) {
        case PROJECT_LIST_REQUEST:
            return { loading: true, projects: [] }

        case PROJECT_LIST_SUCCESS:
            return { loading: false, projects: action.payload }

        case PROJECT_LIST_FAIL:
            return { loading: false, error: action.payload }

        default:
            return state
    }
}

export const projectDetailReducer = (state = { project: { tasks: [] } }, action) => {
    switch (action.type) {
        case PROJECT_DETAIL_REQUEST:
            return { loading: true, project: { tasks: [] } }

        case PROJECT_DETAIL_SUCCESS:
            return { loading: false, project: action.payload }

        case PROJECT_DETAIL_FAIL:
            return { loading: false, error: action.payload }

        default:
            return state
    }
}

export const projectCreateReducer = (state = {}, action) => {
    switch (action.type) {
        case PROJECT_CREATE_REQUEST:
            return { loading: true }

        case PROJECT_CREATE_SUCCESS:
            return { loading: false, success: true, project: action.payload }

        case PROJECT_CREATE_FAIL:
            return { loading: false, error: action.payload }

        case PROJECT_CREATE_RESET:
            return {}

        default:
            return state
    }
}

export const taskCreateReducer = (state = {}, action) => {
    switch (action.type) {
        case TASK_CREATE_REQUEST:
            return { loading: true }

        case TASK_CREATE_SUCCESS:
            return { loading: false, success: true, task: action.payload }

        case TASK_CREATE_FAIL:
            return { loading: false, error: action.payload }

        case TASK_CREATE_RESET:
            return {}

        default:
            return state
    }
}
