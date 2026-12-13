
import React from "react";
import "./Photos.css";

const companyPhotos = [
  {
    id: 1,
    title: "Company Infrastructure",
    image: "/company1.jpg",
  },
  {
    id: 2,
    title: "Our Operations",
    image: "/company2.jpg",
  },
  {
    id: 3,
    title: "Our Team",
    image: "/company3.jpg",
  },
  {
    id: 4,
    title: "Company Activities",
    image: "/company4.jpg",
  },
  {
    id: 5,
    title: "Our Journey",
    image: "/company5.jpg",
  },
];

function Photos() {
  return (
    <section className="photos-page">
      <div className="photos-header">
        <span className="photos-subtitle">OUR GALLERY</span>

        <h1>
          Company <span>Photos</span>
        </h1>

        <p>
          A glimpse of our company, infrastructure,
          operations and journey towards excellence.
        </p>
      </div>

      <div className="photos-grid">
        {companyPhotos.map((photo) => (
          <div className="photo-card" key={photo.id}>
            <img
              src={photo.image}
              alt={photo.title}
              loading="lazy"
            />

            <div className="photo-overlay">
              <h3>{photo.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Photos;
