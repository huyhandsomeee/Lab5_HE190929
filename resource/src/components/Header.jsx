import React from 'react';
import { Badge, Container, Nav, Navbar } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Header() {
    return (
        <Navbar bg="black" variant="dark" expand="lg" className="mb-3 shadow-sm">
            <Container>
                <Navbar.Brand as={Link} to="/" className="fw-bold">
                    Ngo Quang Huy System
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="main-navbar-nav" />
                <Navbar.Collapse id="main-navbar-nav">
                    <Nav className="ms-auto align-items-center fw-bold">
                        <Nav.Link as={Link} to="/">
                            Home Directory
                        </Nav.Link>
                        <Nav.Link as={Link} to="/create">
                            <Badge bg="light" text="black" >
                                + Create Employee
                            </Badge>
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default Header;
