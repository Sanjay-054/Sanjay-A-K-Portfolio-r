import { projects } from '../data/projects';
import { asset } from '../config/assets';

export default function Projects() {
  return (
    <main className="py-5">
      <div className="container">
        <h2 className="mb-5 display-6 fw-bold">My Projects</h2>

        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {projects.map((p) => (
            <div className="col" key={p.title}>
              <div
                className={`card project-card h-100 shadow-sm border border-secondary border-opacity-10${p.image ? '' : ' p-3'}`}
              >
                {p.image && (
                  <div className="card-img-container">
                    <img src={asset(p.image)} alt={p.alt} />
                  </div>
                )}
                <div className="card-body d-flex flex-column">
                  <h3 className="h5 fw-bold mb-2">{p.title}</h3>
                  <div className="mb-3">
                    <small className="text-muted">{p.date}</small>
                  </div>
                  <p className="small text-body-secondary flex-grow-1 mb-0">{p.desc}</p>
                  <div className="skills-tags w-100 mt-3">
                    {p.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
