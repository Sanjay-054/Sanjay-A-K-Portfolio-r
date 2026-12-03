export default function Contact() {
  return (
    <main className="fade-in contact-section">
      <div className="container py-5">
        <h2 className="mb-4 display-6 fw-bold">Contact Me</h2>

        <div className="row g-4">
          <div className="col-12 col-md-5">
            <div className="card p-4 h-100 shadow-sm bg-body">
              <h5 className="fw-bold mb-3">Get in touch</h5>
              <p className="contact-intro text-muted mb-4">
                I’m a passionate IT professional focused on continuous learning and building impactful solutions. I’m always
                open to connecting, collaborating, and discussing new ideas.
              </p>

              <ul className="list-unstyled d-flex flex-column gap-3">
                <li>
                  <i className="fas fa-envelope me-2 text-primary"></i>{' '}
                  <a href="mailto:aksanjay04@gmail.com" className="text-decoration-none text-reset">
                    aksanjay04@gmail.com
                  </a>
                </li>
                <li>
                  <i className="fas fa-phone-alt me-2 text-primary"></i>{' '}
                  <a href="tel:+919698360360" className="text-decoration-none text-reset">
                    +91 9698 360 360
                  </a>
                </li>
                <li>
                  <i className="fab fa-linkedin me-2 text-primary"></i>{' '}
                  <a
                    href="https://www.linkedin.com/in/sanjay-a-k-820286293"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-decoration-none text-reset"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <i className="fab fa-github me-2 text-primary"></i>{' '}
                  <a
                    href="https://github.com/Sanjay-054/Sanjay-054_DFA06BF8B38CDA790B546972FF74F452"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-decoration-none text-reset"
                  >
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-12 col-md-7">
            <div className="card p-4 mb-4 shadow-sm bg-body">
              <h5 className="mb-3 fw-bold">Send Me An Email</h5>
              <form className="row g-3" action="mailto:aksanjay04@gmail.com" method="post" encType="text/plain">
                <div className="col-12 col-sm-6">
                  <input type="text" name="Name" className="form-control" placeholder="Your Name" required />
                </div>
                <div className="col-12 col-sm-6">
                  <input type="email" name="Email" className="form-control" placeholder="Your Email" required />
                </div>
                <div className="col-12">
                  <textarea name="Message" className="form-control" placeholder="Your Message" rows={5} required></textarea>
                </div>
                <div className="col-12 text-end">
                  <button type="submit" className="btn btn-primary px-4">
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
