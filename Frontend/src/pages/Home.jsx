import React from 'react';
import '../css/Home.css'

import { Container, Row,Col } from 'reactstrap';
import heroImg from '../assets/images/hero-img01.jpg'
import heroImg02 from '../assets/images/hero-img02.jpg'
import heroVideo from '../assets/images/hero-video.mp4'
import worldImg from '../assets/images/world.png'
import experienceImg from '../assets/images/experience.png'

import Subtitle from '../shared/Subtitle';

import SearchBar from '../shared/SearchBar';
import ServiceList from '../services/ServiceList';
import FeaturedTourList from '../Components/Featured-tours/FeaturedTourList';

import MasonryImagesGallery from '../Components/Image-Gallery/MasonryImagesGallery';
import Testimonials from '../Components/Testimonial/Testimonials';
import Newsletter from '../shared/Newsletter';


const App = ()=>{

  return <>

    <section>
      <Container>
        <Row>
          <Col lg='6'>
            <div className="hero_content">
              <div className="hero_subtitle d-flex align-items-center">
                <Subtitle  subtitle={'Know Before You Go'}/>
                <img src={worldImg} alt="  "  />
              </div>
              <h1>Traveling opens the door to creating <span className="highlight">memories</span></h1>
              <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Excepturi tempora, earum, deleniti iure laborum vero totam laboriosam adipisci sequi itaque atque sapiente similique nihil culpa, nulla animi. Rem, nulla quidem.

              </p>
            </div>
          </Col>

          <Col lg='2'>
            <div className="hero_img-box">
              <img src={heroImg} alt="" />
            </div>
          </Col>
          <Col lg='2'>
            <div className="hero_img-box mt-4">
              <video src={heroVideo} alt="" controls/>
            </div>
          </Col>          <Col lg='2'>
            <div className="hero_img-box mt-5">
              <img src={heroImg02} alt="" />
            </div>
          </Col>
          <SearchBar />
        </Row>
      </Container>
    </section>

    <section>
      <Container>
        <Row>
          <Col lg='3'>
            <h5 className="services_subtitle">What we serve</h5>
            <h2 className="services_title">We offer our best servoces</h2>
          </Col>

          <ServiceList />
        </Row>
      </Container>
    </section>
  




    <section>
      <Container>
        <Row>
          <Col lg='12' className="mb-5">
            <Subtitle subtitle={"Explore"} />
            <h2 className="featured_tour-title">Our featured tours</h2 >
          </Col>
          <FeaturedTourList />
        </Row>
      </Container>
    </section>





    <section>
      <Container>
        <Row>
          <Col lg='6'>
            <div className='experience_content'>
              <Subtitle subtitle={'Experience'}/>
              <h2>
                With all of our experience <br />
                we will serve you.
              </h2>
              <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                <br /> Asperiores possimus dignissimos soluta veritatis deleniti aperiam.
              </p>
            </div>

            <div className="counter_wrapper d-flex align-items-center gap-5">
              <div className="counter_box">
                <span>12k+</span>
                <h6>Successfull Trips </h6>
              </div>
              <div className="counter_box">
                <span>2k+</span>
                <h6>Regular Clients</h6>
              </div>
              <div className="counter_box">
                <span>15+</span>
                <h6>Years Experience </h6>
              </div>
            </div>
          </Col>
          <Col lg="6">
            <div className="expirence_img">
              <img src={experienceImg} alt="" />
            </div>
          </Col>
        </Row>
      </Container>
    </section>


    <section>
      <Container>
        <Row>
          <Col lg='12'>
          <Subtitle subtitle={'Gallery'}/>
          <h2 className="gallery_title"> Visit Our customers tour gallery</h2>
          </Col>
          <Col lg='12'>
            <MasonryImagesGallery />
          </Col>
        </Row>
      </Container>
    </section>




    <section>
      <Container>
        <Row>
          <Col lg='12'>
            <Subtitle subtitle={'Fans Love'} />
            <h2 className='testimonial_title'>What our fans say about us</h2>
          </Col>
          <Col lg='12'>
            <Testimonials />
          </Col>
        </Row>
      </Container>

    </section>


    <Newsletter />

  </>

}

export default App;