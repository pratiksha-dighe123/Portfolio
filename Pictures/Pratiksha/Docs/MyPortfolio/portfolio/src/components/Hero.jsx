import { TypeAnimation } from "react-type-animation";

function Hero() {
  return (
    <section className="bg-slate-950 text-white min-h-screen flex items-center justify-center">
      <div className="text-center">

        <h1 className="text-6xl font-bold">
          Pratiksha Dighe
        </h1>

        <TypeAnimation
          sequence={[
            "Java Full Stack Developer",
            2000,
            "React Developer",
            2000,
            "MSc Computer Science Student",
            2000,
          ]}
          wrapper="span"
          speed={50}
          repeat={Infinity}
          className="text-2xl text-blue-400"
        />

        <p className="mt-6 text-gray-300 max-w-xl mx-auto">
          Passionate Java Full Stack Developer skilled in
          Java, Spring Boot, Hibernate, React and MySQL.
        </p>

      </div>
    </section>
  );
}

export default Hero;