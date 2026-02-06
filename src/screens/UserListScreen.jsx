import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Container, Table, Button, Badge, Spinner, Alert } from 'react-bootstrap'
import Layout from '../components/Layout'
import { listUsers } from '../actions/userActions'
import './UserList.css'

function UserListScreen() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const userList = useSelector(state => state.userList)
  const { loading, error, users } = userList

  const userLogin = useSelector(state => state.userLogin)
  const { userInfo } = userLogin || {}

  useEffect(() => {
    if (userInfo && userInfo.role !== 'admin') {
      navigate('/')
    }
    
    if (userInfo?.token) {
      dispatch(listUsers(userInfo.token))
    }
  }, [dispatch, userInfo])

  const handleCreateUser = () => {
    navigate('/users/create')
  }

  const getRoleBadge = (role) => {
    const roleLower = role?.toLowerCase() || 'user'
    if (roleLower === 'admin') return <Badge bg="danger">{role}</Badge>
    if (roleLower === 'manager') return <Badge bg="warning">{role}</Badge>
    if (roleLower === 'user') return <Badge bg="info">{role}</Badge>
    return <Badge bg="secondary">{role}</Badge>
  }

  return (
    <Layout>
      <Container className='py-5'>
        <div className='d-flex justify-content-between align-items-center mb-4'>
          <h2>Users Management</h2>
          <Button variant="primary" onClick={handleCreateUser}>
            + Create User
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
        ) : users && users.length > 0 ? (
          <div className='table-responsive'>
            <Table hover className='users-table'>
              <thead>
                <tr>
                  <th>First Name</th>
                  <th>Last Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className='user-row'>
                    <td className='user-name'>{user.first_name}</td>
                    <td className='user-name'>{user.last_name}</td>
                    <td className='user-email'>{user.email}</td>
                    <td>{getRoleBadge(user.role)}</td>
                    <td>
                      <Button 
                        variant="outline-primary" 
                        size="sm"
                        className='me-2'
                      >
                        Edit
                      </Button>
                      <Button 
                        variant="outline-danger" 
                        size="sm"
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        ) : (
          <Alert variant="info">No users found.</Alert>
        )}
      </Container>
    </Layout>
  )
}

export default UserListScreen
