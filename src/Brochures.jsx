import { useState } from "react";
import "./Brochures.css";

const brochures = [
  { name: "Viper Clip", image: "/brochures/Viper_clip.png" },
  { name: "Peg Kit", image: "/brochures/Peg_Kit.png" },
  { name: "Tips Stent", image: "/brochures/Tips_Stent.png" },
  { name: "Purastat", image: "/brochures/Purastat.png" },
  { name: "Biliary Stent", image: "/brochures/Biliary_Stent.png" },
  { name: "Biopsy Gun Fully Automatic", image: "/brochures/Biopsy_Gun_Fully_Automatic.jpg" },
  { name: "Pancreatic Stent", image: "/brochures/PANCREATIC_STENT.jpg" },
];

function Brochures() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="brochures-section" id="brochures">
      <div className="brochures-heading">
        <span>MY DESIGN COLLECTION</span>
        <h2>Creative <span>Brochures.</span></h2>
        <p>Professional product brochures designed with creativity and clarity.</p>
      </div>

      <div className="brochures-grid">
        {brochures.map((item, index) => (
          <div
            className="brochure-card"
            key={index}
            onClick={() => setSelected(item)}
          >
            <img src={item.image} alt={item.name} loading="lazy" />
            <div className="brochure-info">
              <h3>{item.name}</h3>
              <span>View Project ↗</span>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="brochure-lightbox" onClick={() => setSelected(null)}>
          <button onClick={() => setSelected(null)}>×</button>
          <img
            src={selected.image}
            alt={selected.name}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}

export default Brochures;