import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { Container, Form, Button, Card, Spinner, Alert, Row, Col } from 'react-bootstrap'
import Layout from '../components/Layout'
import { createTask } from '../actions/projectActions'
import { listUsers } from '../actions/userActions'
import './TaskCreate.css'

function TaskCreateScreen() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { id } = useParams()

  const [formData, setFormData] = useState({
    task_name: '',
    task_description: '',
    user_assigned: '',
    start_date: '',
    end_date: ''
  })

  const [errors, setErrors] = useState({})

  const taskCreate = useSelector(state => state.taskCreate)
  const { loading: createLoading, error: createError, success } = taskCreate

  const userLogin = useSelector(state => state.userLogin)
  const { userInfo } = userLogin

  const userList = useSelector(state => state.userList)
  const { loading: listLoading, users } = userList

  useEffect(() => {
    // Check if user is admin or manager
    if (userInfo && !['admin', 'manager'].includes(userInfo.role)) {
      navigate('/')
    }
    // Fetch users list
    dispatch(listUsers(userInfo?.token))
  }, [dispatch, userInfo])

  useEffect(() => {
    if (success) {
      navigate(`/projects/${id}`)
    }
  }, [success, navigate, id])

  const getAvailableUsers = () => {
    if (!users) return []
    
    // If user is admin, show both managers and users
    if (userInfo?.role === 'admin') {
      return users.filter(user => ['manager', 'user'].includes(user.role))
    }
    
    // If user is manager, show only users with 'user' role
    if (userInfo?.role === 'manager') {
      return users.filter(user => user.role === 'user')
    }
    
    return []
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.task_name.trim()) {
      newErrors.task_name = 'Task name is required'
    }

    if (!formData.start_date) {
      newErrors.start_date = 'Start date is required'
    }

    if (!formData.end_date) {
      newErrors.end_date = 'End date is required'
    }

    if (formData.start_date && formData.end_date && new Date(formData.start_date) >= new Date(formData.end_date)) {
      newErrors.end_date = 'End date must be after start date'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    dispatch(createTask(id, formData, userInfo?.token))
  }

  const availableUsers = getAvailableUsers()

  return (
    <Layout>
      <Container className='py-5'>
        <Row className='justify-content-center'>
          <Col lg={8}>
            <Card className='create-card'>
              <Card.Header className='bg-success text-white'>
                <h3 className='mb-0'>Create New Task</h3>
              </Card.Header>

              <Card.Body>
                {createError && <Alert variant="danger">{createError}</Alert>}

                <Form onSubmit={handleSubmit}>
                  <Form.Group className='mb-4'>
                    <Form.Label className='form-label'>
                      Task Name <span className='text-danger'>*</span>
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="task_name"
                      value={formData.task_name}
                      onChange={handleChange}
                      placeholder="Enter task name"
                      isInvalid={!!errors.task_name}
                      className='form-input'
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.task_name}
                    </Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group className='mb-4'>
                    <Form.Label className='form-label'>Task Description</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={4}
                      name="task_description"
                      value={formData.task_description}
                      onChange={handleChange}
                      placeholder="Enter task description (optional)"
                      className='form-input'
                    />
                  </Form.Group>

                  <Form.Group className='mb-4'>
                    <Form.Label className='form-label'>Assign User</Form.Label>
                    {listLoading ? (
                      <div className='d-flex align-items-center'>
                        <Spinner animation="border" size="sm" className='me-2' />
                        Loading users...
                      </div>
                    ) : (
                      <Form.Select
                        name="user_assigned"
                        value={formData.user_assigned}
                        onChange={handleChange}
                        className='form-input'
                      >
                        <option value="">Select a user (optional)...</option>
                        {availableUsers.map(user => (
                          <option key={user.id} value={user.id}>
                            {user.first_name} {user.last_name} ({user.role})
                          </option>
                        ))}
                      </Form.Select>
                    )}
                    {availableUsers.length === 0 && !listLoading && (
                      <Form.Text className='text-warning d-block mt-2'>
                        No available users to assign. 
                        {userInfo?.role === 'manager' ? ' Please ask an admin to create users.' : ' Please create users first.'}
                      </Form.Text>
                    )}
                  </Form.Group>

                  <Row>
                    <Col md={6}>
                      <Form.Group className='mb-4'>
                        <Form.Label className='form-label'>
                          Start Date <span className='text-danger'>*</span>
                        </Form.Label>
                        <Form.Control
                          type="date"
                          name="start_date"
                          value={formData.start_date}
                          onChange={handleChange}
                          isInvalid={!!errors.start_date}
                          className='form-input'
                        />
                        <Form.Control.Feedback type="invalid">
                          {errors.start_date}
                        </Form.Control.Feedback>
                      </Form.Group>
                    </Col>

                    <Col md={6}>
                      <Form.Group className='mb-4'>
                        <Form.Label className='form-label'>
                          End Date <span className='text-danger'>*</span>
                        </Form.Label>
                        <Form.Control
                          type="date"
                          name="end_date"
                          value={formData.end_date}
                          onChange={handleChange}
                          isInvalid={!!errors.end_date}
                          className='form-input'
                        />
                        <Form.Control.Feedback type="invalid">
                          {errors.end_date}
                        </Form.Control.Feedback>
                      </Form.Group>
                    </Col>
                  </Row>

                  <div className='d-flex gap-2 mt-5'>
                    <Button
                      variant="success"
                      type="submit"
                      disabled={createLoading}
                      className='btn-submit'
                    >
                      {createLoading ? (
                        <>
                          <Spinner
                            as="span"
                            animation="border"
                            size="sm"
                            role="status"
                            aria-hidden="true"
                            className='me-2'
                          />
                          Creating...
                        </>
                      ) : (
                        'Create Task'
                      )}
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={() => navigate(`/projects/${id}`)}
                      disabled={createLoading}
                    >
                      Cancel
                    </Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </Layout>
  )
}

export default TaskCreateScreen
