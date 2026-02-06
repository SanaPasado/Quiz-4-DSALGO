import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Homescreen from './screens/Homescreen'
import ProjectDetail from './screens/ProjectDetail'
import UsersList from './screens/UsersList'
import RegisterUser from './screens/RegisterUser'
import ProjectCreate from './screens/ProjectCreateScreen'
import './App.css'

function App() {
  return (
    <div className="App">
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Homescreen />} />
          <Route path="/projects/:pk" element={<ProjectDetail />} />
          <Route path="/users" element={<UsersList />} />
          <Route path="/register" element={<RegisterUser />} />
          <Route path="/project/create" element={<ProjectCreate />} />
        </Routes>
        <Footer />
      </Router>
    </div>
  )
}

export default App