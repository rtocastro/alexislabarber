import { useRef, useState } from "react";

import cut01 from "../assets/images/gallery/cut-01.jpeg";
import cut02 from "../assets/images/gallery/cut-02.jpeg";
import cut03 from "../assets/images/gallery/cut-03.jpeg";

const galleryImages = [
  {
    id: 1,
    src: cut01,
    alt: "Fresh haircut by Alexis La Barber",
  },
  {
    id: 2,
    src: cut02,
    alt: "Detailed fade by Alexis La Barber",
  },
  {
    id: 3,
    src: cut03,
    alt: "Barber work by Alexis La Barber",
  },
];

function Gallery() {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  function scrollToSlide(index) {
    const track = trackRef.current;

    if (!track) return;

    const slides = track.querySelectorAll(".gallery-slide");
    const targetSlide = slides[index];

    if (!targetSlide) return;

    targetSlide.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });

    setActiveIndex(index);
  }

  function handlePrevious() {
    const nextIndex =
      activeIndex === 0
        ? galleryImages.length - 1
        : activeIndex - 1;

    scrollToSlide(nextIndex);
  }

  function handleNext() {
    const nextIndex =
      activeIndex === galleryImages.length - 1
        ? 0
        : activeIndex + 1;

    scrollToSlide(nextIndex);
  }

  function handleScroll() {
    const track = trackRef.current;

    if (!track) return;

    const slides = Array.from(
      track.querySelectorAll(".gallery-slide")
    );

    const trackCenter =
      track.scrollLeft + track.clientWidth / 2;

    let closestIndex = 0;
    let closestDistance = Infinity;

    slides.forEach((slide, index) => {
      const slideCenter =
        slide.offsetLeft + slide.clientWidth / 2;

      const distance = Math.abs(trackCenter - slideCenter);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  }

  return (
    <section id="gallery" className="page-section gallery-section">
      <div className="gallery-heading-row">
        <div className="section-heading">
          <p className="eyebrow">Recent Work</p>
          <h2>Fresh cuts and clean details</h2>
        </div>

        <div className="gallery-controls">
          <button
            type="button"
            onClick={handlePrevious}
            aria-label="View previous haircut"
          >
            ←
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="View next haircut"
          >
            →
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="gallery-track"
        onScroll={handleScroll}
      >
        {galleryImages.map((image, index) => (
          <figure
            className="gallery-slide"
            key={image.id}
          >
            <img
              src={image.src}
              alt={image.alt}
              loading={index === 0 ? "eager" : "lazy"}
            />

            <figcaption>
              Alexis La Barber
            </figcaption>
          </figure>
        ))}
      </div>

      <div
        className="gallery-dots"
        aria-label="Gallery navigation"
      >
        {galleryImages.map((image, index) => (
          <button
            key={image.id}
            type="button"
            className={
              index === activeIndex
                ? "gallery-dot gallery-dot-active"
                : "gallery-dot"
            }
            onClick={() => scrollToSlide(index)}
            aria-label={`View haircut ${index + 1}`}
            aria-current={
              index === activeIndex ? "true" : undefined
            }
          />
        ))}
      </div>
    </section>
  );
}

export default Gallery;