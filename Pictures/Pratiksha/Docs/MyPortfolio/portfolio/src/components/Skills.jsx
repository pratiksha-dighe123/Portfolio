import { motion } from "framer-motion";

const skillsData = [
  {
    category: "Frontend",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS"],
  },
  {
    category: "Backend",
    skills: [
      "Core Java",
      "Advanced Java",
      "JDBC",
      "JSP",
      "Servlets",
      "Spring Boot",
      "Hibernate",
      "REST APIs",
    ],
  },
  {
    category: "Database",
    skills: ["MySQL"],
  },
  {
    category: "Tools",
    skills: ["Git", "GitHub", "Maven", "Postman", "VS Code", "Eclipse"],
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="bg-slate-950 text-white py-20 px-6"
    >
      <h2 className="text-4xl font-bold text-center mb-12">
        Technical Skills
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

        {skillsData.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="bg-slate-900 rounded-2xl p-6 shadow-lg border border-slate-700"
          >
            <h3 className="text-2xl font-semibold mb-4 text-blue-400">
              {item.category}
            </h3>

            <div className="flex flex-wrap gap-2">
              {item.skills.map((skill, i) => (
                <span
                  key={i}
                  className="bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 px-3 py-1 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>

          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;