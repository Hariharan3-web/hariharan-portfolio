import { useState } from "react";
import "./MoviePosters.css";

const posters = Array.from({ length: 17 }, (_, index) => ({
  id: index + 1,
  image: `/movie-posters/movie-poster-${index + 1}.${index < 2 ? "webp" : "jpeg"}`,
}));

function MoviePosters() {
  const [selectedPoster, setSelectedPoster] = useState(null);

  return (
    <section className="movie-gallery" id="movie-posters">
      <div className="movie-gallery-heading">
        <span>MY CREATIVE COLLECTION</span>
        <h2>
          Movie <span>Posters.</span>
        </h2>
        <p>
          A collection of cinematic poster designs inspired by storytelling,
          visuals and creative composition.
        </p>
      </div>

      <div className="movie-poster-grid">
        {posters.map((poster) => (
          <div
            className="movie-poster-card"
            key={poster.id}
            onClick={() => setSelectedPoster(poster)}
          >
            <img
              src={poster.image}
              alt={`Movie Poster ${poster.id}`}
              loading="lazy"
            />

            <div className="poster-overlay">
              <span>View Poster ↗</span>
            </div>
          </div>
        ))}
      </div>

      {selectedPoster && (
        <div
          className="poster-lightbox"
          onClick={() => setSelectedPoster(null)}
        >
          <button
            className="poster-close"
            onClick={() => setSelectedPoster(null)}
          >
            ×
          </button>

          <img
            src={selectedPoster.image}
            alt="Full size movie poster"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}

export default MoviePosters;