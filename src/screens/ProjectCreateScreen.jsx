import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Container, Form, Button, Card, Spinner, Alert, Row, Col } from 'react-bootstrap'
import Layout from '../components/Layout'
import { createProject } from '../actions/projectActions'
import { listUsers } from '../actions/userActions'
import './ProjectCreate.css'

function ProjectCreateScreen() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  
  const [formData, setFormData] = useState({
    project_name: '',
    project_description: '',
    manager_id: '',
    start_date: '',
    end_date: ''
  })

  const [errors, setErrors] = useState({})

  const projectCreate = useSelector(state => state.projectCreate)
  const { loading: createLoading, error: createError, success } = projectCreate

  const userLogin = useSelector(state => state.userLogin) || {}
  const { userInfo } = userLogin

  const userList = useSelector(state => state.userList)
  const { loading: listLoading, users } = userList

  useEffect(() => {
    if (userInfo && userInfo.role !== 'admin') {
      navigate('/')
    }
  
    dispatch(listUsers(userInfo?.token))
  }, [dispatch, userInfo])

  useEffect(() => {
    if (success) {
      navigate('/')
    }
  }, [success, navigate])

  const getManagersList = () => {
    if (!users) return []
    // Filter only ?? idfk
    return users.filter(user => user.role === 'manager')
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.project_name.trim()) {
      newErrors.project_name = 'Project name is required'
    }

    if (!formData.manager_id) {
      newErrors.manager_id = 'Please select a manager'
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

    dispatch(createProject(formData, userInfo?.token))
  }

  const managers = getManagersList()

  return (
    <Layout>
      <Container className='py-5'>
        <Row className='justify-content-center'>
          <Col lg={8}>
            <Card className='create-card'>
              <Card.Header className='bg-primary text-white'>
                <h3 className='mb-0'>Create New Project</h3>
              </Card.Header>

              <Card.Body>
                {createError && <Alert variant="danger">{createError}</Alert>}

                <Form onSubmit={handleSubmit}>
                  {/* Project Name */}
                  <Form.Group className='mb-4'>
                    <Form.Label className='form-label'>
                      Project Name <span className='text-danger'>*</span>
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="project_name"
                      value={formData.project_name}
                      onChange={handleChange}
                      placeholder="Enter project name"
                      isInvalid={!!errors.project_name}
                      className='form-input'
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.project_name}
                    </Form.Control.Feedback>
                  </Form.Group>

                  {/* Project Description */}
                  <Form.Group className='mb-4'>
                    <Form.Label className='form-label'>Project Description</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={4}
                      name="project_description"
                      value={formData.project_description}
                      onChange={handleChange}
                      placeholder="Enter project description (optional)"
                      className='form-input'
                    />
                  </Form.Group>

                  {/* Manager Assignment */}
                  <Form.Group className='mb-4'>
                    <Form.Label className='form-label'>
                      Assign Manager <span className='text-danger'>*</span>
                    </Form.Label>
                    {listLoading ? (
                      <div className='d-flex align-items-center'>
                        <Spinner animation="border" size="sm" className='me-2' />
                        Loading managers...
                      </div>
                    ) : (
                      <Form.Select
                        name="manager_id"
                        value={formData.manager_id}
                        onChange={handleChange}
                        isInvalid={!!errors.manager_id}
                        className='form-input'
                      >
                        <option value="">Select a manager...</option>
                        {managers.map(manager => (
                          <option key={manager.id} value={manager.id}>
                            {manager.first_name} {manager.last_name} ({manager.email})
                          </option>
                        ))}
                      </Form.Select>
                    )}
                    <Form.Control.Feedback type="invalid">
                      {errors.manager_id}
                    </Form.Control.Feedback>
                    {managers.length === 0 && !listLoading && (
                      <Form.Text className='text-warning d-block mt-2'>
                        No managers available. Please create managers first.
                      </Form.Text>
                    )}
                  </Form.Group>

                  {/* Dates Row */}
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

                  {/* Buttons */}
                  <div className='d-flex gap-2 mt-5'>
                    <Button
                      variant="primary"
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
                        'Create Project'
                      )}
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={() => navigate('/')}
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

export default ProjectCreateScreen
