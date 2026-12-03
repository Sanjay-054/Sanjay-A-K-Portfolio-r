import { certifications } from '../data/certifications';
import { asset } from '../config/assets';

const imgStyle = { maxHeight: '120px', objectFit: 'contain' };

export default function Certifications() {
  return (
    <main className="fade-in cert-section">
      <div className="container py-5" style={{ position: 'relative', zIndex: 2 }}>
        <h2 className="mb-4">Certifications</h2>
        <div className="row g-3 mb-5">
          {certifications.map((c) => (
            <div className="col-6 col-sm-4 col-md-3" key={c.label}>
              <div className="card cert-card text-center p-3 h-100">
                <img src={asset(c.img)} className="card-img-top img-fluid mx-auto" alt={c.alt} style={imgStyle} />
                <div className="card-body p-2">
                  <p className="card-text mb-0">{c.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <h2 className="mb-4">Achievements</h2>
        <div className="row g-3">
          <div className="col-12 col-md-4">
            <div className="card cert-card text-center p-3 h-100">
              <img
                src={asset('Attendance.jpg')}
                className="card-img-top img-fluid mx-auto"
                alt="100% Attendance"
                style={imgStyle}
              />
              <div className="card-body p-2">
                <p className="card-text mb-0">
                  <b>100% Attendance</b> – First Semester
                </p>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="card cert-card p-3 h-100">
              <img
                src={asset('International Conference certificate.PNG')}
                className="card-img-top img-fluid mx-auto mb-2"
                alt="International Conference"
                style={imgStyle}
              />
              <div className="card-body p-2">
                <p className="card-text">
                  I presented and published a project abstract titled{' '}
                  <b>“AN ENCRYPTION DRIVEN FRAMEWORK FOR DATA INTEGRITY AND PROTECTION IN MODERN DIGITAL ECOSYSTEM”</b> at the
                  International Conference on <b>“Securing the Digital Future Through Intelligent and Multidisciplinary Innovations”</b>.
                  <br />
                  <small className="text-muted">Publication ISBN: 978-81-995114-2-2</small>
                </p>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="card cert-card p-3 h-100">
              <img
                src={asset('seating arrangement.jpg')}
                className="card-img-top img-fluid mx-auto mb-2"
                alt="Seating Arrangement"
                style={imgStyle}
              />
              <div className="card-body p-2">
                <p className="card-text">
                  Presented project <b>“STUDENT EXAMINATION SEATING ARRANGEMENT”</b> at the International Conference on{' '}
                  <b>Future Computing – Navigation Through the Age of Intelligent Systems</b>.
                  <br />
                  <small className="text-muted">Publication ISBN: 978-93-48733-42-9</small>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
