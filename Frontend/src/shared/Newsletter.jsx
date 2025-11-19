import React from "react";
import './newsletter.css';

import { Container, Row, Col } from "reactstrap";
import maleTourist from '../assets/images/male-tourist.png';

const Newsletter = () => {
    return (
        <section className="newsletter">
            <Container>
                <Row>
                    <Col lg="6">
                        <div className="newsletter_content">
                            <h3>Subscribe now to get useful traveling information.</h3>

                            <div className="newsletter_input">
                                <input type="email" placeholder="Enter your Email" />
                                <button className="btn newsletter_btn">Subscribe</button>
                            </div>

                            <p>
                                Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                                Asperiores possimus dignissimos soluta veritatis deleniti aperiam.
                            </p>
                        </div>
                    </Col>

                    {/* Corrected from 'lh' to 'lg' */}
                    <Col lg="6">
                        <div className="newsletter_img">
                            <img src={maleTourist} alt="Tourist" />    
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default Newsletter;
