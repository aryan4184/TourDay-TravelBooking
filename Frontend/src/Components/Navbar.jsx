import { Link, useNavigate } from 'react-router-dom'
import '../css/Navbar.css'

export default function Navbar() {
  const navigate = useNavigate()

  const handleBrandClick = (e) => {
    e.preventDefault()
    navigate('/')
  }

  return (
    <nav className="site-nav">
      <div className="nav-left">
        <a href="/" className="brand" onClick={handleBrandClick}>
          <span className="project-name">TourDay</span>
        </a>
      </div>
      <div className="nav-right">
        <Link to="/home" className="nav-link">Home</Link>
        
        <Link to="/register" className="nav-link">Register</Link>
        <Link to="/login" className="nav-link primary">Login</Link>

      </div>
    </nav>
  )
}
