
import React, { useState, useEffect } from "react";
import Footer from "../components/Footer";
import "./Photos.css";

const companyPhotos = [
  {
    id: 1,
    title: "Welcome to JN Fuel",
    description: "Our vision, our workplace and our journey.",
    image: "/Company1.jpeg",
    alt: "JN Fuel Private Limited company photograph",
  },
  {
    id: 2,
    title: "Our Infrastructure",
    description: "Building a strong foundation for excellence.",
    image: "/Company2.jpeg",
    alt: "JN Fuel Private Limited infrastructure and facilities",
  },
  {
    id: 3,
    title: "Our Workplace",
    description: "A professional environment built for growth.",
    image: "/Company3.jpeg",
    alt: "JN Fuel Private Limited workplace",
  },
  {
    id: 4,
    title: "Our Company",
    description: "Together, we move towards a better future.",
    image: "/Company4.jpeg",
    alt: "JN Fuel Private Limited company and team",
  },
  {
    id: 5,
    title: "Our Journey",
    description: "Growing stronger with every step.",
    image: "/Company5.jpeg",
    alt: "JN Fuel Private Limited company journey",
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
        <div className="jn-gallery-heading">
          <span>JN FUEL PRIVATE LIMITED</span>

          <h1>
            JN Fuel Company Photo <strong>Gallery</strong>
          </h1>

          <div className="jn-heading-line"></div>

          <p>
            Explore JN Fuel Private Limited company photos, infrastructure,
            workplace and journey. Discover more about our company and vision.
          </p>
        </div>

        <div className="jn-carousel">
          <div className="jn-carousel-image" key={currentSlide}>
            <img
              src={companyPhotos[currentSlide].image}
              alt={companyPhotos[currentSlide].alt}
              title={companyPhotos[currentSlide].title}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />

            <div className="jn-carousel-overlay">
              <div className="jn-slide-content">
                <span>JN FUEL GALLERY</span>

                <h2>{companyPhotos[currentSlide].title}</h2>

                <p>{companyPhotos[currentSlide].description}</p>
              </div>
            </div>
          </div>

          <button
            className="jn-slide-arrow jn-prev"
            onClick={prevSlide}
            aria-label="Previous photo"
          >
            &#10094;
          </button>

          <button
            className="jn-slide-arrow jn-next"
            onClick={nextSlide}
            aria-label="Next photo"
          >
            &#10095;
          </button>

          <div className="jn-slide-counter">
            0{currentSlide + 1} / 0{companyPhotos.length}
          </div>
        </div>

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

        {/* All photos are included in the page HTML for search engines */}
        <div className="jn-gallery-bottom">
          <h2>Every Picture Tells Our Story</h2>
          <p>JN Fuel Private Limited</p>
        </div>

        <div className="jn-gallery-seo-images">
          {companyPhotos.map((photo) => (
            <figure key={photo.id}>
              <img
                src={photo.image}
                alt={photo.alt}
                title={photo.title}
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <h3>{photo.title}</h3>
                <p>{photo.description}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Photos;
