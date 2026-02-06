import { configureStore } from '@reduxjs/toolkit'
import { userListReducer, userRegisterReducer } from './reducers/userReducer'
import { projectListReducer, projectDetailReducer, projectCreateReducer, taskCreateReducer } from './reducers/projectReducer'

const reducer = {
    userList: userListReducer,
    userRegister: userRegisterReducer,
    projectList: projectListReducer,
    projectDetail: projectDetailReducer,
    projectCreate: projectCreateReducer,
    taskCreate: taskCreateReducer
}

const initialState = {

}

const store = configureStore({
    reducer: reducer,
    preloadedState: initialState
})

export default store 