
import React from "react";
import "./Photos.css";

const companyPhotos = [
  {
    id: 1,
    title: "Our Company",
    description: "A glimpse of JN Fuel Private Limited.",
    image: "/Company1.jpeg",
  },
  {
    id: 2,
    title: "Our Infrastructure",
    description: "Our workplace and business infrastructure.",
    image: "/Company2.jpeg",
  },
  {
    id: 3,
    title: "Our Workplace",
    description: "A professional and welcoming environment.",
    image: "/Company3.jpeg",
  },
  {
    id: 4,
    title: "Our Office",
    description: "The place where ideas become reality.",
    image: "/Company4.jpeg",
  },
  {
    id: 5,
    title: "Our Journey",
    description: "Building a better future with JN Fuel.",
    image: "/Company5.jpeg",
  },
];

function Photos() {
  return (
    <section className="photos-page">

      <div className="photos-background-circle circle-one"></div>
      <div className="photos-background-circle circle-two"></div>

      <div className="photos-container">

        <div className="photos-header">
          <span className="photos-subtitle">
            JN FUEL PRIVATE LIMITED
          </span>

          <h1>
            Our Company <span>Gallery</span>
          </h1>

          <div className="photos-line"></div>

          <p>
            Take a look inside JN Fuel Private Limited.
            Explore our workplace, infrastructure and
            the journey behind our company.
          </p>
        </div>

        <div className="photos-grid">
          {companyPhotos.map((photo, index) => (
            <div className="photo-card" key={photo.id}>

              <div className="photo-image">
                <img
                  src={photo.image}
                  alt={photo.title}
                  loading="lazy"
                />

                <span className="photo-number">
                  0{index + 1}
                </span>
              </div>

              <div className="photo-info">
                <h3>{photo.title}</h3>
                <p>{photo.description}</p>
              </div>

            </div>
          ))}
        </div>

        <div className="photos-footer">
          <h2>Growing Together, Moving Forward</h2>
          <p>JN Fuel Private Limited</p>
        </div>

      </div>
    </section>
  );
}

export default Photos;
