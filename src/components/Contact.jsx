
import { motion } from "framer-motion";
import personal from "../data/personal";

function Contact() {
  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    window.location.href =
      `mailto:${personal.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section className="contact-section" id="contact">
      <motion.div
        className="contact-container"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="section-label">06 / GET IN TOUCH</span>

        <h2>
          Let's create something <span>extraordinary.</span>
        </h2>

        <p className="contact-description">
          Have an idea, opportunity, or interesting project?
          Let's connect and make it happen.
        </p>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-info-item">
              <span>EMAIL</span>
              <a href={`mailto:${personal.email}`}>
                {personal.email} ↗
              </a>
            </div>

            <div className="contact-info-item">
              <span>GITHUB</span>
              <a href={personal.social.github} target="_blank" rel="noreferrer">
                Explore my repositories ↗
              </a>
            </div>

            <div className="contact-info-item">
              <span>LINKEDIN</span>
              <a href={personal.social.linkedin} target="_blank" rel="noreferrer">
                Connect professionally ↗
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your name"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your email"
              required
            />

            <textarea
              name="message"
              placeholder="Tell me about your idea..."
              rows="5"
              required
            />

            <button type="submit">
              Send Message ↗
            </button>
          </form>
        </div>
      </motion.div>
    </section>
  );
}

export default Contact;
