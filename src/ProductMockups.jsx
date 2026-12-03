import { useState } from "react";
import "./ProductMockups.css";

const mockups = [
  { name: "Sprite Advertisement", image: "/product-mockups/sprite-ad.jpg" },
  { name: "Nike Framed Poster", image: "/product-mockups/nike-framed.webp" },
  { name: "Titan Billboard", image: "/product-mockups/titan-billboard.jpeg" },
  { name: "Maaza Advertisement", image: "/product-mockups/maaza-ad.jpeg" },
  { name: "Maaza Billboard", image: "/product-mockups/maaza-billboard.jpeg" },
  { name: "Nike Billboard", image: "/product-mockups/nike-billboard.jpeg" },
  { name: "Titan Advertisement", image: "/product-mockups/titan-ad.jpeg" },
  { name: "Beats Billboard", image: "/product-mockups/beats-billboard.jpeg" },
  { name: "Nike Shoes Poster", image: "/product-mockups/nike-shoes.jpeg" },
  { name: "Pothys Advertisement", image: "/product-mockups/pothys-ad.jpeg" },
  { name: "Pothys Mobile Advertisement", image: "/product-mockups/pothys-mobile.jpeg" },
];

function ProductMockups() {
  const [selected, setSelected] = useState(null);

  const previousImage = () => {
    setSelected((prev) =>
      prev === 0 ? mockups.length - 1 : prev - 1
    );
  };

  const nextImage = () => {
    setSelected((prev) =>
      prev === mockups.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="mockups-section" id="product-mockups">
      <div className="mockups-heading">
        <span>MY CREATIVE COLLECTION</span>
        <h2>Product <span>Mockups.</span></h2>
        <p>Creative product advertisements and realistic brand presentations.</p>
      </div>

      <div className="mockups-grid">
        {mockups.map((item, index) => (
          <div className="mockup-card" key={index}>
            <div
              className="mockup-image"
              onClick={() => setSelected(index)}
            >
              <img src={item.image} alt={item.name} />

              <div className="mockup-overlay">
                <span>View Full Image ↗</span>
              </div>
            </div>

            <div className="mockup-info">
              <h3>{item.name}</h3>
              <span>View Project ↗</span>
            </div>
          </div>
        ))}
      </div>

      {selected !== null && (
        <div
          className="mockup-lightbox"
          onClick={() => setSelected(null)}
        >
          <button
            className="lightbox-close"
            onClick={() => setSelected(null)}
          >
            ×
          </button>

          <button
            className="lightbox-prev"
            onClick={(e) => {
              e.stopPropagation();
              previousImage();
            }}
          >
            ‹
          </button>

          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={mockups[selected].image}
              alt={mockups[selected].name}
            />
            <h3>{mockups[selected].name}</h3>
            <span>{selected + 1} / {mockups.length}</span>
          </div>

          <button
            className="lightbox-next"
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}

export default ProductMockups;