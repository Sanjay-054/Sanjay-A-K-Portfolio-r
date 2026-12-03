import { skillGroups } from '../data/skills';
import { asset } from '../config/assets';

export default function Skills() {
  return (
    <main className="fade-in py-5">
      <div className="container">
        <h2 className="mb-5 display-6 fw-bold">My Skills</h2>

        {skillGroups.map((group, index) => {
          const isLast = index === skillGroups.length - 1;
          return (
            <div key={group.title}>
              <h3 className="h4 fw-semibold mb-3 text-primary">{group.title}</h3>
              <div className={`row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-6 g-4${isLast ? '' : ' mb-5'}`}>
                {group.items.map((skill) => (
                  <div className="col" key={skill.label}>
                    <div className="card h-100 text-center p-3 bg-body skill-card shadow-sm border border-secondary border-opacity-10">
                      <img
                        src={asset(skill.img)}
                        className="card-img-top img-fluid mx-auto mt-2"
                        alt={skill.alt}
                        style={{ maxWidth: '70px', height: '70px', objectFit: 'contain' }}
                      />
                      <div className="card-body p-2 mt-2">
                        <p className="card-text fw-semibold mb-0">{skill.label}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
