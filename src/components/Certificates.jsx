
import { motion } from "framer-motion";
import certificates from "../data/certificates";

function Certificates() {
  const industryCertificates = certificates.filter(
    (cert) => cert.level === "industry"
  );

  const courseCertificates = certificates.filter(
    (cert) => cert.level === "course"
  );

  return (
    <section className="certificates-section" id="certificates">

      {/* SECTION HEADING */}
      <div className="certificates-heading">
        <span className="section-label">
          07 / CERTIFICATIONS
        </span>

        <h2>
          My <span>Credentials.</span>
        </h2>

        <p>
          Professional certifications and continuous learning achievements.
        </p>
      </div>

      {/* INDUSTRY CERTIFICATIONS */}
      {industryCertificates.length > 0 && (
        <div className="certificate-group">
          <div className="certificate-group-heading">
            

          </div>

          <div className="industry-certificate-grid">
            {industryCertificates.map((cert, index) => (
              <motion.article
                key={cert.id}
                className="industry-certificate-card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
              >
                <div className="industry-card-glow"></div>

                <a
                  href={cert.image}
                  target="_blank"
                  rel="noreferrer"
                  className="industry-image"
                >
                  <img src={cert.image} alt={cert.title} />
                  <span>VIEW CERTIFICATE ↗</span>
                </a>

                <div className="industry-card-info">
                  

                  <h3>{cert.title}</h3>

                  <div className="industry-card-meta">
                    <span>{cert.issuer}</span>
                    <span>{cert.date}</span>
                  </div>

                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="verify-link"
                    >
                      VERIFY CREDENTIAL ↗
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      )}

      {/* COURSE CERTIFICATES */}
      {courseCertificates.length > 0 && (
        <div className="certificate-group course-group">
          <div className="certificate-group-heading">

          </div>

          <div className="course-certificate-grid">
            {courseCertificates.map((cert, index) => (
              <motion.a
                key={cert.id}
                href={cert.image}
                target="_blank"
                rel="noreferrer"
                className="course-certificate-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
              >
                <div className="course-image">
                  <img src={cert.image} alt={cert.title} />
                </div>

                <div className="course-card-info">
                  <h4>{cert.title}</h4>
                  <span>{cert.issuer}</span>
                  <small>{cert.date}</small>
                </div>

                <span className="course-arrow">↗</span>
              </motion.a>
            ))}
          </div>
        </div>
      )}

    </section>
  );
}

export default Certificates;
