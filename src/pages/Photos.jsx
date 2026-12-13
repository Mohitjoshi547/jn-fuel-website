
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Photos.css";

const companyPhotos = [
  {
    id: 1,
    title: "Welcome to JN Fuel",
    description: "Our vision, our workplace and our journey.",
    image: "/Company1.jpeg",
  },
  {
    id: 2,
    title: "Our Infrastructure",
    description: "Building a strong foundation for excellence.",
    image: "/Company2.jpeg",
  },
  {
    id: 3,
    title: "Our Workplace",
    description: "A professional environment built for growth.",
    image: "/Company3.jpeg",
  },
  {
    id: 4,
    title: "Our Company",
    description: "Together, we move towards a better future.",
    image: "/Company4.jpeg",
  },
  {
    id: 5,
    title: "Our Journey",
    description: "Growing stronger with every step.",
    image: "/Company5.jpeg",
  },
];

function Photos() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % companyPhotos.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + companyPhotos.length) % companyPhotos.length
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % companyPhotos.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="jn-photos-page">

      {/* GALLERY SECTION */}
      <section className="jn-gallery">

        <div className="jn-gallery-heading">
          <span>JN FUEL PRIVATE LIMITED</span>
          <h1>Our Photo <strong>Gallery</strong></h1>
          <div className="jn-heading-line"></div>
          <p>
            Explore our company, workplace and journey.
            A closer look at the people and vision behind JN Fuel.
          </p>
        </div>

        {/* CAROUSEL */}
        <div className="jn-carousel">

          <div className="jn-carousel-image" key={currentSlide}>
            <img
              src={companyPhotos[currentSlide].image}
              alt={companyPhotos[currentSlide].title}
            />

            <div className="jn-carousel-overlay">
              <div className="jn-slide-content">
                <span>JN FUEL GALLERY</span>
                <h2>{companyPhotos[currentSlide].title}</h2>
                <p>{companyPhotos[currentSlide].description}</p>
              </div>
            </div>
          </div>

          {/* PREVIOUS BUTTON */}
          <button
            className="jn-slide-arrow jn-prev"
            onClick={prevSlide}
            aria-label="Previous photo"
          >
            &#10094;
          </button>

          {/* NEXT BUTTON */}
          <button
            className="jn-slide-arrow jn-next"
            onClick={nextSlide}
            aria-label="Next photo"
          >
            &#10095;
          </button>

          {/* SLIDE COUNTER */}
          <div className="jn-slide-counter">
            0{currentSlide + 1} / 0{companyPhotos.length}
          </div>
        </div>

        {/* DOTS */}
        <div className="jn-carousel-dots">
          {companyPhotos.map((photo, index) => (
            <button
              key={photo.id}
              className={currentSlide === index ? "active" : ""}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Show photo ${index + 1}`}
            />
          ))}
        </div>

        <div className="jn-gallery-bottom">
          <h2>Every Picture Tells Our Story</h2>
          <p>JN Fuel Private Limited</p>
        </div>

      </section>

      {/* FOOTER */}
      <footer className="jn-photos-footer">

        <div className="jn-footer-container">

          <div className="jn-footer-about">
            <img
              src="/jnfuellogo.png"
              alt="JN Fuel Private Limited"
            />

            <h3>JN Fuel Private Limited</h3>

            <p>
              Committed to delivering reliable fuel solutions
              and building a better tomorrow.
            </p>
          </div>

          <div className="jn-footer-links">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/vision">Our Vision</Link>
            <Link to="/products">Products</Link>
            <Link to="/services">Services</Link>
            <Link to="/photos">Photo Gallery</Link>
          </div>

          <div className="jn-footer-links">
            <h3>Explore More</h3>
            <Link to="/why-choose">Why Choose Us</Link>
            <Link to="/contact">Contact Us</Link>
            <Link to="/apply">Apply Now</Link>
          </div>

          <div className="jn-footer-contact">
            <h3>Get In Touch</h3>
            <p>JN Fuel Private Limited</p>
            <Link to="/contact" className="jn-footer-contact-btn">
              Contact Us
            </Link>
          </div>

        </div>

        <div className="jn-footer-bottom">
          <p>
            © {new Date().getFullYear()} JN Fuel Private Limited.
            All Rights Reserved.
          </p>
        </div>

      </footer>

    </div>
  );
}

export default Photos;
