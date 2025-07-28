import 'bootstrap/dist/css/bootstrap.min.css'; // Ensure Bootstrap CSS is imported
import './sidebar-menu.css'; // Importing the CSS file for styles

const menuItems = [
  { id: 1, label: 'Home' },
  { id: 2, label: 'About' },
  { id: 3, label: 'Services' },
  { id: 4, label: 'Contact' },
];

import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useState } from 'react'; // BEGIN: Import useState

function BasicExample() {
  const [ expanded, setExpanded ] = useState( false ); // BEGIN: State for navbar expansion

  return (
    <Navbar
      className="bg-body-tertiary flex-column"
      // style={{ height: '100vh', width: '200px' }}
      expand={'md'} // BEGIN: Control expansion
    >
      <Container fluid>
        <Navbar.Brand href="#home">Barber Flow</Navbar.Brand>
        <Navbar.Toggle
          aria-controls="basic-navbar-nav"
          onClick={() => setExpanded( !expanded )} // BEGIN: Toggle function
        />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="flex">
            {menuItems.map( item => (
              <Nav.Link key={item.id} href={`#${item.label.toLowerCase()}`}>
                {item.label}
              </Nav.Link>
            ) )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default BasicExample;
