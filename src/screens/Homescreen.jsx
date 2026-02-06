import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Container, Table, Button, Collapse, Row, Col, Badge, Spinner, Alert } from 'react-bootstrap'
import Layout from '../components/Layout'
import { listProjects } from '../actions/projectActions'
import './Homescreen.css'

function Homescreen() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [expanded, setExpanded] = useState({})

  const { loading, error, projects } = useSelector(state => state.projectList)
  const { userInfo } = useSelector(state => state.userLogin) || {}

  useEffect(() => {
    dispatch(listProjects())
  }, [dispatch])

  const toggleExpanded = (id) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const getStatusColor = (status) => {
    const s = status?.toLowerCase() || 'pending'
    const colors = { completed: 'success', in_progress: 'primary', pending: 'warning' }
    return colors[s] || 'secondary'
  }

  const filteredProjects = projects ? 
    (userInfo?.role === 'admin' ? projects : projects.filter(p => p.manager_id === userInfo?.id || p.users?.includes(userInfo?.id))) 
    : []


  return (
    <Layout>
      <Container className='py-5'>
        <div className='d-flex justify-content-between align-items-center mb-4'>
          <h2>Projects</h2>
          {userInfo?.role === 'admin' && (
            <Button variant="primary" onClick={() => navigate('/projects/create')}>
              + New Project
            </Button>
          )}
        </div>

        {loading && (
          <div className='text-center'>
            <Spinner animation="border" />
          </div>
        )}

        {error && <Alert variant="danger">{error}</Alert>}

        {!loading && !error && filteredProjects.length === 0 && (
          <Alert variant="info">No projects yet.</Alert>
        )}

        {!loading && filteredProjects.length > 0 && (
          <div className='table-responsive'>
            <Table hover>
              <thead>
                <tr>
                  <th></th>
                  <th>Name</th>
                  <th>Status</th>
                  <th>Manager</th>
                  <th>Start</th>
                  <th>End</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredProjects.map(project => (
                  <React.Fragment key={project.id}>
                    <tr>
                      <td onClick={() => toggleExpanded(project.id)} style={{cursor: 'pointer', width: '30px'}}>
                        {expanded[project.id] ? '▼' : '▶'}
                      </td>
                      <td onClick={() => toggleExpanded(project.id)} style={{cursor: 'pointer'}}>
                        <strong>{project.project_name}</strong>
                      </td>
                      <td>
                        <Badge bg={getStatusColor(project.status)}>
                          {project.status}
                        </Badge>
                      </td>
                      <td>{project.manager_name || '-'}</td>
                      <td>{new Date(project.start_date).toLocaleDateString()}</td>
                      <td>{new Date(project.end_date).toLocaleDateString()}</td>
                      <td>
                        <Button 
                          variant="outline-primary" 
                          size="sm"
                          onClick={() => navigate(`/projects/${project.id}`)}
                        >
                          View
                        </Button>
                      </td>
                    </tr>
                    <tr>
                      <td colSpan="7">
                        <Collapse in={expanded[project.id]}>
                          <div className='p-4'>
                            <Row className='mb-3'>
                              <Col md={6}>
                                <h5>Description</h5>
                                <p>{project.project_description || 'No description'}</p>
                              </Col>
                              <Col md={6}>
                                <h5>Hours</h5>
                                <p><strong>Used:</strong> {project.hours_consumed || 0}</p>
                                <p><strong>Total:</strong> {project.total_hours || '-'}</p>
                              </Col>
                            </Row>
                            {project.tasks?.length > 0 && (
                              <div className='mt-3'>
                                <h5>Tasks</h5>
                                {project.tasks.map(task => (
                                  <div key={task.id} className='p-2 mb-2 border rounded'>
                                    <div className='d-flex justify-content-between'>
                                      <div>
                                        <strong>{task.task_name}</strong>
                                        <p className='text-muted small'>{task.task_description}</p>
                                        <small>Assigned: {task.user_assigned_name || 'Unassigned'}</small>
                                      </div>
                                      <Badge bg={getStatusColor(task.status)}>
                                        {task.status}
                                      </Badge>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </Collapse>
                      </td>
                    </tr>
                  </React.Fragment>
                ))}
              </tbody>
            </Table>
          </div>
        )}
      </Container>
    </Layout>
  )
}

export default Homescreen