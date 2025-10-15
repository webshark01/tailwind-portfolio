import { skills } from '../data';
import SectionTitle from './SectionTitle';
import SkillsCard from './SkillsCard';

const Skills = () => {
  return (
    <section
      className="py-20 bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200"
      id="skills"
    >
      <div className="align-element">
        <SectionTitle text="tech stack" />
        <div className="py-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <SkillsCard key={skill.id} {...skill} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
