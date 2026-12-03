import { useState } from "react";
import { motion } from "framer-motion";
import Branding from "./Branding.jsx";
import Categories from "./Categories.jsx";
import Skills from "./Skills.jsx";
import Education from "./Education.jsx";
import Contact from "./Contact.jsx";

import {
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Download,
  Menu,
  X,
} from "lucide-react";

import {
  FaLinkedinIn,
  FaBehance,
  FaInstagram,
} from "react-icons/fa";

import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    "Home",
    "About",
    "Experience",
    "Portfolio",
    "Skills",
    "Education",
    "Contact",
  ];

  return (
    <div className="portfolio">

      {/* NAVBAR */}

      <nav className="navbar">

        <a href="#home" className="logo">
          <span>H</span>S
          <strong>HARIHARAN S</strong>
        </a>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className={link === "Home" ? "active-link" : ""}
            >
              {link}
            </a>
          ))}
        </div>

        <a href="/resume.pdf" download className="resume-btn">
          <Download size={17} />
          Download Resume
        </a>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

      </nav>


      {/* HERO SECTION */}

      <section className="hero" id="home">

        <div className="hero-content">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >

            <div className="hello-badge">
              👋 Hello, I'm
            </div>

            <h1>
              HARIHARAN <span>S</span>
            </h1>

            <h2>
              Digital Marketer & Graphic Designer
            </h2>

            <p className="hero-description">
              I create impactful designs, manage digital campaigns
              and build modern web experiences that help brands
              grow and connect with their audience.
            </p>

            <div className="hero-contact">

              <p>
                <Phone size={17} />
                +91 86374 59015
              </p>

              <p>
                <Mail size={17} />
                hariharan0336@gmail.com
              </p>

              <p>
                <MapPin size={17} />
                Devangar Colony, Salem, Tamil Nadu
              </p>

            </div>

            <div className="hero-buttons">

              <a href="#portfolio" className="primary-btn">
                View My Work <ArrowRight size={19} />
              </a>

              <a href="#contact" className="secondary-btn">
                <Mail size={18} /> Contact Me
              </a>

            </div>

            {/* SOCIAL MEDIA LINKS */}

            <div className="social-links">

              <a
                href="https://www.linkedin.com/in/hariharan-s-10a03b362"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="https://www.behance.net/haricreativez"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Behance"
                className="behance"
              >
                <FaBehance />
              </a>

              <a
                href="https://www.instagram.com/hari_creativez"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>

            </div>

          </motion.div>

        </div>


        {/* PROFILE IMAGE */}

        <motion.div
          className="hero-image"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <div className="image-glow"></div>

          <div className="image-backdrop"></div>

          <img
            src="/hariharan.png"
            alt="Hariharan S - Digital Marketer and Graphic Designer"
          />

          <div className="floating-text">
            Design<br />
            Market<br />
            Grow
            <span></span>
          </div>

          <div className="floating-icon ps">Ps</div>
          <div className="floating-icon ai">Ai</div>
          <div className="floating-icon meta">∞</div>
          <div className="floating-icon react">⚛</div>

        </motion.div>

        <div className="scroll-down">
          <span>↓</span>
          Scroll Down
        </div>

      </section>


      {/* ABOUT SECTION */}

      <section className="about-section" id="about">

        <motion.div
          className="about-left"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          <span className="section-tag">GET TO KNOW ME</span>

          <h2>
            About <span>Me.</span>
          </h2>

          <p className="about-intro">
            I'm Hariharan S, a creative professional passionate about
            Digital Marketing, Graphic Design and Web Development.
          </p>

          <p className="about-description">
            I enjoy transforming ideas into meaningful visual experiences
            and creating digital strategies that help brands grow.
            With experience in social media campaigns, branding,
            creative design and modern web technologies, I focus on
            delivering impactful and user-friendly solutions.
          </p>

          <p className="about-description">
            I'm always exploring new creative tools, technologies
            and innovative ways to improve my skills.
          </p>

          <a href="#experience" className="about-btn">
            Explore My Journey <ArrowRight size={18} />
          </a>

        </motion.div>


        <motion.div
          className="about-right"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          <div className="about-card">
            <div className="about-card-icon">✦</div>
            <h3>Digital Marketing</h3>
            <p>
              Social Media Campaigns, Meta Ads and Brand Growth.
            </p>
          </div>

          <div className="about-card">
            <div className="about-card-icon">✎</div>
            <h3>Graphic Design</h3>
            <p>
              Branding, Visual Communication and Creative Designs.
            </p>
          </div>

          <div className="about-card">
            <div className="about-card-icon">&lt;/&gt;</div>
            <h3>Web Development</h3>
            <p>
              Modern Websites using React.js and Next.js.
            </p>
          </div>

        </motion.div>

      </section>


      {/* EXPERIENCE SECTION */}

      <section className="experience-section" id="experience">

        {/* LEFT CONTENT */}

        <motion.div
          className="experience-left"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          <span className="section-tag">
            PROFESSIONAL JOURNEY
          </span>

          <h2>
            Exper<span>ience.</span>
          </h2>

          <p className="experience-intro">
            A blend of corporate experience and freelance
            projects, helping me build strong skills in
            Digital Marketing, Graphic Design and Brand
            Communication.
          </p>

          {/* EXPERIENCE STATS */}

          <div className="experience-stats">

            <div className="stat-card">
              <h3>3+</h3>
              <p>Years of<br />Experience</p>
            </div>

            <div className="stat-card">
              <h3>10+</h3>
              <p>Projects<br />Completed</p>
            </div>

            <div className="stat-card">
              <h3>5+</h3>
              <p>Brands<br />Worked With</p>
            </div>

          </div>

        </motion.div>


        {/* RIGHT TIMELINE */}

        <div className="experience-timeline">

          {/* TNBF */}

          <motion.div
            className="experience-card"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >

            <div className="timeline-dot"></div>

            <div className="company-logo">
              <img src="/tnbf-logo.png" alt="TNBF Logo" />
            </div>

            <div className="experience-details">

              <h3>Digital Marketing Executive</h3>

              <h4>Tamilnadu Business Finance (TNBF)</h4>

              <span className="experience-date">
                March 2026 – November 2026
              </span>

            </div>

            <div className="experience-description">

              <p>
                <span>●</span>
                Planned and managed Meta marketing campaigns
                across Facebook and Instagram.
              </p>

              <p>
                <span>●</span>
                Designed marketing creatives, posters and
                campaign assets.
              </p>

              <p>
                <span>●</span>
                Coordinated with sales and marketing teams
                for brand promotion.
              </p>

            </div>

          </motion.div>


          {/* RAOMED */}

          <motion.div
            className="experience-card"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            <div className="timeline-dot"></div>

            <div className="company-logo">
              <img src="/raomed-logo.png" alt="Raomed Logo" />
            </div>

            <div className="experience-details">

              <h3>Fullstack Creative Designer</h3>

              <h4>Raomed Devices</h4>

              <span className="experience-date">
                November 2026 – Present
              </span>

            </div>

            <div className="experience-description">

              <p>
                <span>●</span>
                Designed product brochures, catalogues,
                flyers and marketing materials.
              </p>

              <p>
                <span>●</span>
                Created visual content for digital and
                print marketing campaigns.
              </p>

              <p>
                <span>●</span>
                Worked on website design and creative
                communication projects.
              </p>

            </div>

          </motion.div>


          {/* FREELANCE */}

          <motion.div
            className="experience-card"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >

            <div className="timeline-dot"></div>

            <div className="company-logo freelance-logo">
              <img
                src="/freelance-logo.png"
                alt="Freelance Graphic Designer"
              />
            </div>

            <div className="experience-details">

              <h3>Freelance Graphic Designer</h3>

              <h4>Self-Employed</h4>

              <span className="experience-date">
                March 2026 – Present
              </span>

            </div>

            <div className="experience-description">

              <p>
                <span>●</span>
                Created branding, social media designs
                and promotional creatives.
              </p>

              <p>
                <span>●</span>
                Designed logos, brand identities,
                posters and digital assets.
              </p>

              <p>
                <span>●</span>
                Managed creative projects from concept
                to final delivery.
              </p>

            </div>

          </motion.div>

        </div>

      </section>


      {/* PORTFOLIO SECTION */}

      <Branding />
      <Categories />

      {/* SKILLS SECTION */}

      <Skills />

      {/* EDUCATION SECTION */}

      <Education />

      {/* CONTACT SECTION */}

      <Contact />

    </div>
  );
}

export default App;