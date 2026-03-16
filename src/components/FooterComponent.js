import React from 'react';
import { Container } from 'react-bootstrap';

const FooterComponent = () => {
    return (
        <footer className="footer-navbar">
            <Container fluid>
                <div className="footer-content">
                    <p className="mb-2">Contact us: (012) 345-6789</p>
                    <p className="mb-0">© 2025 FreshFood Mart. All rights reserved.</p>
                </div>
            </Container>
        </footer>
    );
};
export default FooterComponent;
