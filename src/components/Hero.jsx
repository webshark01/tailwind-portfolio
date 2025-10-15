import heroImg from '../assets/hero.svg';
import { FaGithubSquare, FaLinkedin, FaTwitterSquare } from 'react-icons/fa';

const Hero = () => {
  return (
    <div className="bg-gradient-to-r from-slate-50 via-slate-100 to-slate-200 py-24">
      <div className="align-element grid md:grid-cols-2 items-center gap-8">
        <article>
          <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight text-sky-800">
            I'm John
          </h1>
          <p className="mt-4 text-2xl md:text-3xl text-emerald-600 font-medium capitalize tracking-wide">
            Front-End Developer
          </p>
          <p className="mt-2 text-lg text-slate-600 capitalize tracking-wide">
            turning ideas into interactive reality
          </p>

          <div className="flex gap-x-4 mt-6">
            <a href="#">
              <FaGithubSquare className="h-9 w-9 text-sky-600 hover:text-sky-800 duration-300" />
            </a>
            <a href="#">
              <FaLinkedin className="h-9 w-9 text-sky-600 hover:text-sky-800 duration-300" />
            </a>
            <a href="#">
              <FaTwitterSquare className="h-9 w-9 text-sky-600 hover:text-sky-800 duration-300" />
            </a>
          </div>
        </article>

        <article className="hidden md:block">
          <img
            src={heroImg}
            alt="developer illustration"
            className="h-80 lg:h-96 drop-shadow-2xl"
          />
        </article>
      </div>
    </div>
  );
};

export default Hero;
