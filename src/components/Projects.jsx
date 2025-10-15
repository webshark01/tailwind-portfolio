import ProjectsCard from './ProjectsCard';
import { projects } from '../data';
import SectionTitle from './SectionTitle';

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-20 bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200"
    >
      <div className="align-element">
        <SectionTitle text="web creations" />
        <div className="py-16 grid gap-8 lg:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectsCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
