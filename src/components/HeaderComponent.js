import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import logo from '../assets/logo.png';

const HeaderComponent = () => {
    const navigate = useNavigate();

    const handleLoginClick = () => {
        navigate('/login');
    };

    return (
        <Navbar expand="lg" className="header-navbar">
            <Container fluid className="px-4">
                <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
                    <img
                        src={logo}
                        alt="Logo"
                        style={{ width: '40px', height: '40px', marginRight: '10px' }}
                    />
                    <span className="brand-text fw-bold">FreshFood Mart</span>
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="navbar-nav" />
                <Navbar.Collapse id="navbar-nav">
                    <Nav className="mx-auto">
                        <Nav.Link as={NavLink} to="/" end className="navbar-link">
                            Home
                        </Nav.Link>
                        <Nav.Link as={NavLink} to="/store" className="navbar-link">
                            Store
                        </Nav.Link>
                    </Nav>
                    <Button className="login-btn" onClick={handleLoginClick}>Login</Button>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};
export default HeaderComponent;