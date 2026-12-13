
import React, { useState, useEffect } from "react";
import Footer from "../components/Footer";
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
    <>
      <section className="jn-gallery">

        {/* HEADING */}
        <div className="jn-gallery-heading">
          <span>JN FUEL PRIVATE LIMITED</span>

          <h1>
            Our Photo <strong>Gallery</strong>
          </h1>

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

          {/* PREVIOUS */}
          <button
            className="jn-slide-arrow jn-prev"
            onClick={prevSlide}
            aria-label="Previous photo"
          >
            &#10094;
          </button>

          {/* NEXT */}
          <button
            className="jn-slide-arrow jn-next"
            onClick={nextSlide}
            aria-label="Next photo"
          >
            &#10095;
          </button>

          {/* COUNTER */}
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

        {/* BOTTOM TEXT */}
        <div className="jn-gallery-bottom">
          <h2>Every Picture Tells Our Story</h2>
          <p>JN Fuel Private Limited</p>
        </div>

      </section>

      {/* EXISTING WEBSITE FOOTER */}
      <Footer />
    </>
  );
}

export default Photos;
