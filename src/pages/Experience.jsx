import { experience } from '../data/experience';

export default function Experience() {
  return (
    <main className="py-5">
      <section className="experience-section container">
        <h2 className="mb-5 display-6 fw-bold">Professional Experience</h2>

        <div className="timeline">
          {experience.map((job, index) => (
            <div className="timeline-item" key={job.title}>
              <div className="timeline-icon"></div>
              <div className="timeline-content">
                <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
                  <div>
                    <h3 className="h4 fw-bold mb-1">{job.title}</h3>
                    <h5 className="text-muted fw-semibold mb-0">{job.company}</h5>
                  </div>
                  <span className="badge bg-secondary bg-opacity-10 text-secondary border border-secondary border-opacity-25 px-3 py-2">
                    {job.period}
                  </span>
                </div>
                <p className={index === 0 ? 'mb-3' : 'mb-0'}>{job.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
