import "./Branding.css";

const brands = [
  {
    name: "THREAD & CO",
    category: "Fashion Brand Identity",
    description:
      "A complete fashion brand identity with modern visuals and premium brand communication.",
    image: "/branding/thread-co-cover.jpg",
    pdf: "/branding/THREAD & CO.pdf",
    number: "01",
  },
  {
    name: "VYROX",
    category: "Sportswear Brand Identity",
    description:
      "A bold sportswear identity combining performance, confidence and modern visual design.",
    image: "/branding/vyrox-cover.jpg",
    pdf:  "/branding/VYROX.pdf",
    number: "02",
  },
  {
    name: "LENSORA",
    category: "Photography Brand Identity",
    description:
      "A premium photography and cinematography identity built around elegance and creativity.",
    image: "/branding/lensora-cover.jpg",
    pdf: "/branding/LENSORA.pdf",
    number: "03",
  },
];

function Branding() {
  return (
    <section className="branding-section" id="portfolio">

      <div className="branding-heading">
        <span>MY CREATIVE WORK</span>

        <h2>
          Brand <span>Identity.</span>
        </h2>

        <p>
          Building meaningful brands through strategy,
          creativity and visual storytelling.
        </p>
      </div>

      <div className="branding-grid">

        {brands.map((brand) => (
          <div className="brand-card" key={brand.number}>

           <div className="brand-image">
  <iframe
    src={`${brand.pdf}#page=1&toolbar=0&navpanes=0&view=FitH`}
    title={brand.name}
  />

              <span className="brand-number">
                {brand.number}
              </span>

              <a
                href={brand.pdf}
                target="_blank"
                rel="noreferrer"
                className="brand-view"
              >
                View Project ↗
              </a>
            </div>

            <div className="brand-info">

              <span>{brand.category}</span>

              <h3>{brand.name}</h3>

              <p>{brand.description}</p>

              <a
                href={brand.pdf}
                target="_blank"
                rel="noreferrer"
              >
                Explore Case Study ↗
              </a>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Branding;