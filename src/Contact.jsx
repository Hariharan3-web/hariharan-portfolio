import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaBehance, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import "./Contact.css";

function Contact() {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    emailjs
      .sendForm(
        "service_a2wpx1e",
       "template_hx1msxj",
        form.current,
        {
          publicKey: "3EgVoizGEmjvGgerO",
        }
      )
      .then((response) => {
        console.log("EmailJS Success:", response);

        setStatus(
          "Message sent successfully! Thank you for contacting me."
        );

        form.current.reset();
      })
      .catch((error) => {
        console.error("EmailJS Status:", error.status);
        console.error("EmailJS Error Details:", error.text);
        console.error("Full EmailJS Error:", error);

        setStatus(
          `Message could not be sent. Error: ${error.text || error.message || "Please try again."}`
        );
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="contact-info">
          <span className="section-tag">GET IN TOUCH</span>

          <h2>
            Let's Work <span>Together.</span>
          </h2>

          <p>
            Have a project in mind or looking for a creative designer?
            Feel free to reach out. Let's create something amazing together.
          </p>

          <div className="contact-details">
            <a href="mailto:hariharan0336@gmail.com">
              <Mail />
              <div>
                <small>Email Me</small>
                <span>hariharan0336@gmail.com</span>
              </div>
            </a>

            <a href="tel:+918637459015">
              <Phone />
              <div>
                <small>Call Me</small>
                <span>+91 86374 59015</span>
              </div>
            </a>

            <div className="contact-location">
              <MapPin />
              <div>
                <small>Location</small>
                <span>Salem, Tamil Nadu, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-social-area">
          <h3>Connect With Me</h3>
          <p>Find me on social platforms</p>

          <div className="contact-socials">
            <a
              href="https://www.behance.net/haricreativez"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Behance"
              className="social-icon"
            >
              <FaBehance />
            </a>

            <a
              href="https://www.linkedin.com/in/hariharan-s-10a03b362"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="social-icon"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="https://www.instagram.com/hari_creativez"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="social-icon"
            >
              <FaInstagram />
            </a>
          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="contact-form-wrapper">

          <div className="form-heading">
            <span className="section-tag">LET'S TALK</span>

            <h3>
              Send Me a <span>Message.</span>
            </h3>

            <p>
              Have a project or an opportunity?
              I'd love to hear from you.
            </p>
          </div>

          <form
            ref={form}
            className="contact-form"
            onSubmit={sendEmail}
          >

            <div className="form-row">

              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  required
                />
              </div>

            </div>

            <div className="form-group">
              <label>Subject</label>
              <input
                type="text"
                name="subject"
                placeholder="What is this about?"
                required
              />
            </div>

            <div className="form-group">
              <label>Your Message</label>
              <textarea
                name="message"
                rows="6"
                placeholder="Write your message here..."
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="send-message-btn"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Message"}
              {!loading && <span>→</span>}
            </button>

            {status && (
              <p className="form-status" role="status">
                {status}
              </p>
            )}

          </form>
        </div>

      </div>
    </section>
  );
}

export default Contact;