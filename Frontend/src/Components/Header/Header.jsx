import React, { useEffect, useRef } from "react";
import { Container, Row, Button } from 'reactstrap';
import { NavLink, Link } from "react-router-dom";
import logo from '../../assets/images/logo.png';
import './header.css';

const nav_links = [
    {
        path: '/home',
        display: 'Home'
    },
    {
        path: '#',
        display: 'About'
    },
    {
        path: '/tours',
        display: 'Tours'
    },
];

const Header = () => {
    const headerRef = useRef(null);

    // Function to add/remove sticky header class based on scroll position
    const stickyHeaderFunc = () => {
        if (document.body.scrollTop > 80 || document.documentElement.scrollTop > 80) {
            headerRef.current.classList.add("sticky_header");
        } else {
            headerRef.current.classList.remove("sticky_header");
        }
    };

    useEffect(() => {
        // Add scroll event listener on mount
        window.addEventListener('scroll', stickyHeaderFunc);

        // Cleanup scroll event listener on unmount
        return () => {
            window.removeEventListener('scroll', stickyHeaderFunc);
        };
    }, []); // Empty dependency array ensures the effect runs only once when the component mounts

    return (
        <header className="header" ref={headerRef}>
            <Container>
                <Row>
                    <div className="nav_wrapper d-flex align-items-center justify-content-between">
                        {/* Logo Section */}
                        <div className="logo">
                            <Link to="/">
                                <img src={logo} alt="TourDay logo" />
                                <span>TourDay</span>
                            </Link>
                        </div>

                        {/* Navigation Menu */}
                        <div className="navigation">
                            <ul className="menu d-flex align-items-center gap-5">
                                {nav_links.map((item, index) => (
                                    <li className="nav_item" key={index}>
                                        <NavLink to={item.path} activeClassName="active">
                                            {item.display}
                                        </NavLink>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Right-side buttons */}
                        <div className="nav_right d-flex align-items-center gap-4">
                            <div className="nav_btns d-flex align-items-center gap-4">
                                <Button color="secondary" className="btn secondary_btn">
                                    <Link to="/login" className="link-style">Login</Link>
                                </Button>
                                <Button color="primary" className="btn primary_btn">
                                    <Link to="/register" className="link-style">Register</Link>
                                </Button>
                            </div>

                            {/* Mobile Menu Icon */}
                            <span className="mobile_menu">
                                <i className="ri-menu-line"></i>
                            </span>
                        </div>
                    </div>
                </Row>
            </Container>
        </header>
    );
};

export default Header;
