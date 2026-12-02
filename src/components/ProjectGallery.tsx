"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { imageUrl, type ProjectGalleryItem } from "@/data/portfolio";

interface ProjectGalleryProps {
  projectTitle: string;
  images: ProjectGalleryItem[];
}

export default function ProjectGallery({
  projectTitle,
  images,
}: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const previous = useCallback(() => {
    setActiveIndex((current) => (current - 1 + images.length) % images.length);
  }, [images.length]);

  const next = useCallback(() => {
    setActiveIndex((current) => (current + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxOpen(false);
      if (event.key === "ArrowLeft") previous();
      if (event.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightboxOpen, next, previous]);

  if (!images.length) return null;

  return (
    <>
      <section
        className="detail-gallery"
        aria-label={`${projectTitle} visual gallery`}
      >
        <div className="detail-gallery__header">
          <div>
            <span className="eyebrow">
              <span className="eyebrow__dot" />
              05 / PROJECT GALLERY
            </span>
            <h2>Inside the experience.</h2>
          </div>
          <p>Select any frame to inspect visual details in full view.</p>
        </div>

        <div className="detail-gallery__grid">
          {images.map((image, index) => (
            <button
              className={`detail-gallery__card${index === activeIndex ? " is-active" : ""}`}
              key={`${image.id}-${index}`}
              type="button"
              onClick={() => {
                setActiveIndex(index);
                setLightboxOpen(true);
              }}
              aria-label={`Expand ${image.title}`}
            >
              <span className="detail-gallery__media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imageUrl(image.id, 1100, 85)}
                  alt={`${projectTitle} — ${image.title}`}
                  loading="lazy"
                />
                <span className="detail-gallery__expand" aria-hidden="true">
                  <Expand size={16} />
                </span>
              </span>
              <span className="detail-gallery__caption">
                <span>
                  <strong>{image.title}</strong>
                  <small>{image.description}</small>
                </span>
                <span className="detail-gallery__index">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </span>
            </button>
          ))}
        </div>

        <div className="detail-gallery__bar">
          <span className="detail-gallery__count">
            {String(activeIndex + 1).padStart(2, "0")} <i>/</i>{" "}
            {String(images.length).padStart(2, "0")}
          </span>
          <div className="detail-gallery__controls">
            <button
              type="button"
              onClick={previous}
              aria-label="Previous gallery item"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next gallery item"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {lightboxOpen && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} lightbox`}
          onClick={() => setLightboxOpen(false)}
        >
          <button
            className="gallery-lightbox__close"
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close lightbox"
          >
            <X size={20} />
          </button>

          <button
            className="gallery-lightbox__nav gallery-lightbox__nav--prev"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              previous();
            }}
            aria-label="Previous image"
          >
            <ArrowLeft size={20} />
          </button>

          <div
            className="gallery-lightbox__content"
            onClick={(event) => event.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl(images[activeIndex].id, 2000, 90)}
              alt={`${projectTitle} — ${images[activeIndex].title}`}
            />
            <div className="gallery-lightbox__caption">
              <div>
                <span>
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(images.length).padStart(2, "0")}
                </span>
                <h3>{images[activeIndex].title}</h3>
                <p>{images[activeIndex].description}</p>
              </div>
              <span className="gallery-lightbox__project">{projectTitle}</span>
            </div>
          </div>

          <button
            className="gallery-lightbox__nav gallery-lightbox__nav--next"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              next();
            }}
            aria-label="Next image"
          >
            <ArrowRight size={20} />
          </button>
        </div>
      )}
    </>
  );
}
