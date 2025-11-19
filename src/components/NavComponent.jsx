import React from 'react'
import "./NavComponent.css"
import { Link, useNavigate} from 'react-router-dom'
const NavComponent = (props) => {
  const navigate = useNavigate();
  return (
      <nav className='nav-component'>
      <h2>
        <Link to="/">CPISM5StudentsApp</Link>
          
          </h2>


          <div className='button-flex'>
              <button onClick={()=>navigate('/create-student')}>Create Student</button>
          </div>
    </nav>
  )
}

export default NavComponent