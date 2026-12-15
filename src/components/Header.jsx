import { Nav } from 'react-bootstrap'
import { Link } from 'react-router'

// PROVIDED - navigation links. You do not need to change this file.
const Header = () => {
  return (
    <Nav className="justify-content-center">
      <Nav.Link as={Link} to="/">Home</Nav.Link>
      <Nav.Link as={Link} to="/recipes">Recipes</Nav.Link>
    </Nav>
  )
}

export default Header
