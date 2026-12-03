import { useState } from 'react';
import { Link } from 'react-router-dom';
import Typewriter from '../components/Typewriter';
import { asset } from '../config/assets';

export default function Home() {
  const [photoOpen, setPhotoOpen] = useState(false);

  return (
    <main className="fade-in">
      <div className="container py-5">
        <div className="row align-items-center min-vh-75">
          <div className="col-md-5 text-center mt-5 mt-md-0">
            <img
              src={asset('linkedin.jpg')}
              alt="Sanjay A.K"
              className="profile-pic img-fluid shadow-lg rounded-circle border border-4 border-primary border-opacity-10"
              id="profilePhoto"
              style={{ maxWidth: '260px', cursor: 'pointer' }}
              onClick={() => setPhotoOpen(true)}
            />
          </div>

          <div className="col-md-7 mt-4 mt-md-0">
            <h2 className="mb-2 text-secondary h5 text-uppercase tracking-wider">About Me</h2>
            <h3 className="mb-3 display-6 fw-bold">
              I am a <Typewriter />
            </h3>
            <p className="lead text-body-secondary">
              I'm Sanjay A.K — an emerging IT professional with a strong foundation in full-stack development and quality
              assurance, currently working as an Analyst Trainee at Cognizant. I hold a BCA degree and have gained hands-on
              experience through internships and real-time projects in web development and automation testing.
            </p>
            <p className="text-body-secondary">
              Active hackathon participant and former Secretary of the PCEC CLG Empowerment Cell. I have presented and
              published project abstracts at international conferences, demonstrating continuous learning and innovation.
            </p>
            <div className="mt-4">
              <a href={asset('Sanjay A K Resuma.pdf')} download className="btn btn-primary me-2 px-4 shadow-sm">
                Download Resume
              </a>{' '}
              <Link to="/contact" className="btn btn-outline-primary px-4">
                Contact Me
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Profile photo lightbox */}
      <div
        id="photoModal"
        className="image-modal"
        style={{
          display: photoOpen ? 'flex' : 'none',
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgba(0,0,0,0.85)',
          zIndex: 2000,
          alignItems: 'center',
          justifyContent: 'center',
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) setPhotoOpen(false);
        }}
      >
        <span
          className="close"
          style={{ position: 'absolute', top: '20px', right: '30px', color: 'white', fontSize: '40px', cursor: 'pointer' }}
          onClick={() => setPhotoOpen(false)}
        >
          &times;
        </span>
        <img
          className="modal-content img-fluid m-auto"
          id="modalProfile"
          src={asset('linkedin.jpg')}
          alt="Sanjay A.K"
          style={{ maxWidth: '80%', maxHeight: '80%', display: 'block', marginTop: '10vh' }}
        />
      </div>
    </main>
  );
}
