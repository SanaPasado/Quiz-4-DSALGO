import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams, useNavigate } from 'react-router-dom'
import { Container, Row, Col, Card, Badge, Spinner, Alert, Button, Table } from 'react-bootstrap'
import Layout from '../components/Layout'
import { getProjectDetail } from '../actions/projectActions'
import './ProjectDetail.css'

function ProjectDetailScreen() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { pk } = useParams()

  const projectDetail = useSelector(state => state.projectDetail)
  const { loading, error, project } = projectDetail

  const userLogin = useSelector(state => state.userLogin)
  const { userInfo } = userLogin

  useEffect(() => {
    dispatch(getProjectDetail(pk))
  }, [dispatch, pk])

  const getStatusBadge = (status) => {
    const statusLower = status?.toLowerCase() || 'pending'
    if (statusLower === 'completed') return <Badge bg="success">{status}</Badge>
    if (statusLower === 'in_progress') return <Badge bg="primary">{status}</Badge>
    if (statusLower === 'pending') return <Badge bg="warning">{status}</Badge>
    return <Badge bg="secondary">{status}</Badge>
  }

  const canCreateTask = () => {
    return userInfo?.role === 'admin' || userInfo?.role === 'manager'
  }

  const handleCreateTask = () => {
    navigate(`/project/${pk}/task/create`)
  }

  const handleBack = () => {
    navigate('/')
  }

  return (
    <Layout>
      <Container className='py-5'>
        <div className='mb-4'>
          <Button variant="secondary" onClick={handleBack} className='mb-3'>
            ← Back to Dashboard
          </Button>
        </div>

        {loading ? (
          <div className='text-center'>
            <Spinner animation="border" role="status">
              <span className="visually-hidden">Loading...</span>
            </Spinner>
          </div>
        ) : error ? (
          <Alert variant="danger">Error: {error}</Alert>
        ) : (
          <>
            <Row className='mb-5'>
              <Col lg={12}>
                <Card className='project-detail-card'>
                  <Card.Body>
                    <div className='d-flex justify-content-between align-items-start mb-3'>
                      <div>
                        <h1 className='mb-2'>{project?.project_name}</h1>
                        <p className='text-muted'>{project?.project_description}</p>
                      </div>
                      {userInfo?.role === 'admin' && (
                        <div>
                          <Button variant="primary" href={`/projects/${pk}/edit`} className='me-2'>
                            Edit Project
                          </Button>
                        </div>
                      )}
                    </div>

                    <Row className='project-info mt-4'>
                      <Col md={3} className='info-col'>
                        <h6 className='text-muted'>Status</h6>
                        {getStatusBadge(project?.status)}
                      </Col>
                      <Col md={3} className='info-col'>
                        <h6 className='text-muted'>Hours Consumed</h6>
                        <p className='info-value'>{project?.hours_consumed || 0} / {project?.total_hours || 'N/A'} hrs</p>
                      </Col>
                      <Col md={3} className='info-col'>
                        <h6 className='text-muted'>Start Date</h6>
                        <p className='info-value'>{project?.start_date ? new Date(project.start_date).toLocaleDateString() : 'N/A'}</p>
                      </Col>
                      <Col md={3} className='info-col'>
                        <h6 className='text-muted'>End Date</h6>
                        <p className='info-value'>{project?.end_date ? new Date(project.end_date).toLocaleDateString() : 'N/A'}</p>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>
              </Col>
            </Row>

            <Row className='mb-5'>
              <Col lg={12}>
                <Card className='tasks-card'>
                  <Card.Header className='d-flex justify-content-between align-items-center'>
                    <h4 className='mb-0'>Tasks</h4>
                    {canCreateTask() && (
                      <Button variant="primary" size="sm" onClick={handleCreateTask}>
                        + Add Task
                      </Button>
                    )}
                  </Card.Header>
                  <Card.Body className='p-0'>
                    {project?.tasks && project.tasks.length > 0 ? (
                      <div className='table-responsive'>
                        <Table hover className='tasks-table'>
                          <thead>
                            <tr>
                              <th>Task Name</th>
                              <th>Description</th>
                              <th>Status</th>
                              <th>Assigned To</th>
                              <th>Hours</th>
                              <th>Start Date</th>
                              <th>End Date</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {project.tasks.map((task) => (
                              <tr key={task.id} className='task-row'>
                                <td className='task-name'>{task.task_name}</td>
                                <td className='task-description'>{task.task_description || '-'}</td>
                                <td>{getStatusBadge(task.status)}</td>
                                <td>{task.user_assigned_name || 'Unassigned'}</td>
                                <td>{task.hours_consumed || 0} hrs</td>
                                <td>{task.start_date ? new Date(task.start_date).toLocaleDateString() : 'N/A'}</td>
                                <td>{task.end_date ? new Date(task.end_date).toLocaleDateString() : 'N/A'}</td>
                                <td>
                                  <Button variant="outline-info" size="sm">
                                    View
                                  </Button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </Table>
                      </div>
                    ) : (
                      <div className='p-4 text-center'>
                        <p className='text-muted'>No tasks created yet.</p>
                        {canCreateTask() && (
                          <Button variant="primary" onClick={handleCreateTask}>
                            Create First Task
                          </Button>
                        )}
                      </div>
                    )}
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </>
        )}
      </Container>
    </Layout>
  )
}

export default ProjectDetailScreen
