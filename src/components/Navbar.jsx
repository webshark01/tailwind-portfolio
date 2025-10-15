import { links } from '../data';

const Navbar = () => {
  return (
    <nav className="bg-slate-50 shadow-md">
      <div className="align-element py-4 flex flex-col sm:flex-row sm:gap-x-16 sm:items-center sm:py-6">
        <h2 className="text-3xl font-bold text-sky-700">
          Web<span className="text-emerald-600">Dev</span>
        </h2>
        <div className="flex gap-x-4 mt-2 sm:mt-0">
          {links.map(({ id, href, text }) => (
            <a
              key={id}
              href={href}
              className="capitalize text-lg tracking-wide text-slate-600 hover:text-sky-700 duration-300"
            >
              {text}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
