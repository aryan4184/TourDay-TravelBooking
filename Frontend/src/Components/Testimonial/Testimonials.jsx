import React from "react";
import Slider from "react-slick";

// Import Slick Carousel CSS
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Import images for the testimonials
import ava01 from "../../assets/images/ava-1.jpg";
import ava02 from "../../assets/images/ava-2.jpg";
import ava03 from "../../assets/images/ava-3.jpg";

const Testimonials = () => {
  // Slider settings
  const settings = {
    dots: true, // Show navigation dots
    infinite: true, // Infinite loop for slides
    autoplay: true, // Autoplay the slider
    speed: 1000, // Speed of transition between slides
    slidesToShow: 3, // Number of slides to show at once
    slidesToScroll: 1, // Number of slides to scroll at once
    responsive: [
      {
        breakpoint: 992, // For screen widths below 992px
        settings: {
          slidesToShow: 2, // Show 2 slides
          slidesToScroll: 1, // Scroll 1 slide
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 576, // For screen widths below 576px (e.g., mobile screens)
        settings: {
          slidesToShow: 1, // Show 1 slide
          slidesToScroll: 1, // Scroll 1 slide
        },
      },
    ],
  };

  return (
    <div className="testimonials-container">
      <Slider {...settings}>
        {/* Testimonial 1 */}
        <div className="testimonial py-4 px-3">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis
            repellendus eveniet veritatis aliquam quisquam recusandae vero. Totam
            minima tenetur earum impedit nemo nihil magnam eaque repudiandae eveniet.
            Amet, alias sunt.
          </p>
          <div className="d-flex align-items-center gap-4 mt-3">
            <img
              src={ava01}
              className="w-25 h-25 rounded-2"
              alt="Abhinav Gupta"
            />
            <div>
              <h6 className="mb-0 mt-3">Abhinav Gupta</h6>
              <p>Customer</p>
            </div>
          </div>
        </div>

        {/* Testimonial 2 */}
        <div className="testimonial py-4 px-3">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis
            repellendus eveniet veritatis aliquam quisquam recusandae vero. Totam
            minima tenetur earum impedit nemo nihil magnam eaque repudiandae eveniet.
            Amet, alias sunt.
          </p>
          <div className="d-flex align-items-center gap-4 mt-3">
            <img
              src={ava02}
              className="w-25 h-25 rounded-2"
              alt="Aryan Gupta"
            />
            <div>
              <h6 className="mb-0 mt-3">Aryan Gupta</h6>
              <p>Customer</p>
            </div>
          </div>
        </div>

        {/* Testimonial 3 */}
        <div className="testimonial py-4 px-3">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis
            repellendus eveniet veritatis aliquam quisquam recusandae vero. Totam
            minima tenetur earum impedit nemo nihil magnam eaque repudiandae eveniet.
            Amet, alias sunt.
          </p>
          <div className="d-flex align-items-center gap-4 mt-3">
            <img
              src={ava03}
              className="w-25 h-25 rounded-2"
              alt="Amit Sharma"
            />
            <div>
              <h6 className="mb-0 mt-3">Amit Sharma</h6>
              <p>Customer</p>
            </div>
          </div>
        </div>

        {/* Testimonial 4 */}
        <div className="testimonial py-4 px-3">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis
            repellendus eveniet veritatis aliquam quisquam recusandae vero. Totam
            minima tenetur earum impedit nemo nihil magnam eaque repudiandae eveniet.
            Amet, alias sunt.
          </p>
          <div className="d-flex align-items-center gap-4 mt-3">
            <img
              src={ava01}
              className="w-25 h-25 rounded-2"
              alt="Abhinav Gupta"
            />
            <div>
              <h6 className="mb-0 mt-3">Abhinav Gupta</h6>
              <p>Customer</p>
            </div>
          </div>
        </div>
      </Slider>
    </div>
  );
};

export default Testimonials;
