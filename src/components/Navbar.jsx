import { NavLink } from 'react-router-dom'

// NavLink adds the class "active" to the link of the current page
function Navbar() {
  return (
    <nav className="navbar">
      <span className="logo">My Collection</span>
      <div className="links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/items">Movies</NavLink>
        <NavLink to="/about">About</NavLink>
      </div>
    </nav>
  )
}

export default Navbar
