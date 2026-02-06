import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './Project.css'

export function Project({project}) {
  const [isOpen, setIsOpen] = useState(false)

  const toggleAccordion = () => {
    setIsOpen(!isOpen)
  }

  return (
    <div className="accordion-container">
      <button 
        className={`accordion ${isOpen ? 'active' : ''}`}
        onClick={toggleAccordion}
      >
        <img src={project.image} alt={project.name} className="accordion-image" />
        <span className="accordion-title">{project.name}</span>
      </button>
      
      <div className={`panel ${isOpen ? 'open' : ''}`}>
        <p className="accordion-description">{project.description}</p>
        <Link to={`/projects/${project.id}`} className="accordion-link">
          View Details
        </Link>
      </div>
    </div>
  )
}

export default Project