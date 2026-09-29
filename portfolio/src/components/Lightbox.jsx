import React, { useEffect } from "react";

function Lightbox({ images, index, onClose, onPrev, onNext }) {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose, onPrev, onNext]);

  if (index === null) return null;

  return (
    <div className="lightbox" onClick={onClose}>
      <button
        type="button"
        className="btn btn-secondary btn-icon lightbox__close"
        aria-label="Close"
        onClick={onClose}
      >
        <i className="ph ph-x" aria-hidden="true" />
      </button>

      {images.length > 1 && (
        <button
          type="button"
          className="btn btn-secondary btn-icon lightbox__nav lightbox__nav--prev"
          aria-label="Previous image"
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
        >
          <i className="ph ph-caret-left" aria-hidden="true" />
        </button>
      )}

      <img
        src={images[index].src}
        alt={images[index].alt}
        className="lightbox__image"
        onClick={(e) => e.stopPropagation()}
      />

      {images.length > 1 && (
        <button
          type="button"
          className="btn btn-secondary btn-icon lightbox__nav lightbox__nav--next"
          aria-label="Next image"
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
        >
          <i className="ph ph-caret-right" aria-hidden="true" />
        </button>
      )}

      <p className="lightbox__caption">
        {images[index].alt} ({index + 1} / {images.length})
      </p>
    </div>
  );
}

export default Lightbox;
