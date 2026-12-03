import { useState, useEffect, useRef } from "react";
import "./Categories.css";
import MoviePosters from "./MoviePosters";
import Brochures from "./Brochures";
import ProductMockups from "./ProductMockups";

const categories = [
  {
    number: "01",
    title: "Brochures",
    description: "Creative and professional brochure designs.",
    count: "7 Projects",
  },
  {
    number: "02",
    title: "Catalogues",
    description: "Organized product catalogues and layouts.",
    count: "Explore Projects",
  },
  {
    number: "03",
    title: "Product Mockups",
    description: "Realistic product and branding presentations.",
    count: "11 Projects",
  },
  {
    number: "04",
    title: "Movie Posters",
    description: "Creative cinematic poster designs.",
    count: "17 Projects",
  },
];

function Categories() {
  const [showBrochures, setShowBrochures] = useState(false);
  const brochureRef = useRef(null);

  useEffect(() => {
    if (showBrochures) {
      brochureRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [showBrochures]);

  const openCategory = (title) => {
    if (title === "Brochures") {
      setShowBrochures((prev) => !prev);
    }

    if (title === "Product Mockups") {
      document.getElementById("product-mockups")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    if (title === "Movie Posters") {
      document.getElementById("movie-posters")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <>
      <section className="categories-section" id="categories">
        <div className="categories-heading">
          <span>EXPLORE MY WORK</span>

          <h2>
            Creative <span>Categories.</span>
          </h2>

          <p>
            Explore my creative projects across different design categories.
          </p>
        </div>

        <div className="categories-grid">
          {categories.map((category) => (
            <div
              className="category-card"
              key={category.number}
              onClick={() => openCategory(category.title)}
              style={{ cursor: "pointer" }}
            >
              <span className="category-number">{category.number}</span>

              <h3>{category.title}</h3>

              <p>{category.description}</p>

              <span className="category-count">{category.count}</span>

              <span className="category-arrow">↗</span>
            </div>
          ))}
        </div>
      </section>

      {showBrochures && (
        <div ref={brochureRef}>
          <Brochures />
        </div>
      )}

      <MoviePosters />

      <ProductMockups />
    </>
  );
}

export default Categories;