import aboutSvg from '../assets/about.svg';
import SectionTitle from './SectionTitle';

const About = () => {
  return (
    <section
      id="about"
      className="py-20 bg-gradient-to-r from-slate-100 via-slate-50 to-slate-200"
    >
      <div className="align-element grid md:grid-cols-2 items-center gap-16">
        <img
          src={aboutSvg}
          alt="About illustration"
          className="w-full h-64 drop-shadow-lg rounded-lg"
        />

        <article>
          <SectionTitle text="code and coffee" />
          <p className="text-slate-700 mt-8 leading-loose text-lg">
            Passionate about writing clean, efficient, and maintainable code.
            Whether it's crafting elegant user interfaces or solving complex
            front-end problems, I believe good code is like good coffee — smooth
            and energizing.
          </p>
        </article>
      </div>
    </section>
  );
};

export default About;
