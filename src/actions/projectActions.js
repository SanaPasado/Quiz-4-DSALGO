import axios from 'axios'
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
  TASK_CREATE_REQUEST,
  TASK_CREATE_SUCCESS,
  TASK_CREATE_FAIL
} from '../constants/projectConstants'

const API = 'http://127.0.0.1:8000/api'

const handleError = (error) => {
  return error.response?.data?.detail || error.message
}

export const listProjects = () => async (dispatch) => {
  try {
    dispatch({ type: PROJECT_LIST_REQUEST })
    const { data } = await axios.get(`${API}/projects`)
    dispatch({ type: PROJECT_LIST_SUCCESS, payload: data })
  } catch (error) {
    dispatch({ type: PROJECT_LIST_FAIL, payload: handleError(error) })
  }
}

export const getProjectDetail = (id) => async (dispatch) => {
  try {
    dispatch({ type: PROJECT_DETAIL_REQUEST })
    const { data } = await axios.get(`${API}/projects/${id}`)
    dispatch({ type: PROJECT_DETAIL_SUCCESS, payload: data })
  } catch (error) {
    dispatch({ type: PROJECT_DETAIL_FAIL, payload: handleError(error) })
  }
}

export const createProject = (projectData, token) => async (dispatch) => {
  try {
    dispatch({ type: PROJECT_CREATE_REQUEST })
    const config = { headers: { Authorization: `Bearer ${token}` } }
    const { data } = await axios.post(`${API}/v1/projects/create/`, projectData, config)
    dispatch({ type: PROJECT_CREATE_SUCCESS, payload: data })
  } catch (error) {
    dispatch({ type: PROJECT_CREATE_FAIL, payload: handleError(error) })
  }
}

export const createTask = (projectId, taskData, token) => async (dispatch) => {
  try {
    dispatch({ type: TASK_CREATE_REQUEST })
    const config = { headers: { Authorization: `Bearer ${token}` } }
    const { data } = await axios.post(`${API}/v1/projects/${projectId}/task/create/`, taskData, config)
    dispatch({ type: TASK_CREATE_SUCCESS, payload: data })
  } catch (error) {
    dispatch({ type: TASK_CREATE_FAIL, payload: handleError(error) })
  }
}
