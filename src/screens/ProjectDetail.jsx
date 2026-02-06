import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { Card, Container, Row, Col, Button } from 'react-bootstrap'
import Layout from '../components/Layout'
import { getProjectDetail } from '../actions/projectActions'
// import { getServiceDetail } from '../actions/serviceActions'

function ProjectDetail() {
  const { pk } = useParams()
  const dispatch = useDispatch()
  const projectDetail = useSelector(state => state.projectDetail)
  const { loading, error, project } = projectDetail

  useEffect(() => {
    dispatch(getProjectDetail(pk))
  }, [dispatch, pk])

  return (
    <Layout>
      {loading ? (
        <Container><p>Loading...</p></Container>
      ) : error ? (
        <Container><p>Error: {error}</p></Container>
      ) : (
        <Container className="py-5">
          <Row>
            <Col md={6}>
              <Card>
                <Card.Img variant="top" src={project.image} />
              </Card>
            </Col>
            <Col md={6}>
              <h2>{project.name}</h2>
              <h4 className="mt-3">${project.price}</h4>
              <p><strong>Duration:</strong> {project.duration_of_project}</p>
              <p><strong>Expert:</strong> {project.name_of_the_expert}</p>
              <p><strong>Description:</strong></p>
              <p>{project.description}</p>
              <Button variant="primary" size="lg">Book Now</Button>
            </Col>
          </Row>
        </Container>
      )}
    </Layout>
  )
}

export default ProjectDetail
