import { FaGithub, FaLinkedin } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="bg-slate-900 text-white px-8 py-4 flex justify-between">
      <h1 className="text-2xl font-bold">
        Pratiksha Dighe
      </h1>

      <div className="flex gap-5 text-2xl">
        <a
          href="https://github.com/pratiksha-dighe123"
          target="_blank"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/pratiksha-dighe-85a847349"
          target="_blank"
        >
          <FaLinkedin />
        </a>
      </div>
    </nav>
  );
}

export default Navbar;