import React from "react";
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaJsSquare,
  FaPython,
  FaGitAlt,
} from "react-icons/fa";
import { SiCplusplus, SiTailwindcss, SiMysql, SiFigma } from "react-icons/si";

const skills = [
  { name: "C++", icon: <SiCplusplus />, category: "Languages" },
  { name: "Python", icon: <FaPython />, category: "Languages" },
  { name: "JavaScript", icon: <FaJsSquare />, category: "Languages" },
  { name: "HTML", icon: <FaHtml5 />, category: "Frontend" },
  { name: "CSS", icon: <FaCss3Alt />, category: "Frontend" },
  { name: "React", icon: <FaReact />, category: "Frontend" },
  { name: "Tailwind CSS", icon: <SiTailwindcss />, category: "Frontend" },
  { name: "Git", icon: <FaGitAlt />, category: "Tools" },
  { name: "Figma", icon: <SiFigma />, category: "Tools" },
  { name: "MySQL", icon: <SiMysql />, category: "Tools" },
];

const categories = ["Languages", "Frontend", "Tools"];

function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };

  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            My <span className="text-primary">Skills</span>
          </h2>
          <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            Technologies and tools I work with to bring ideas to life
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-card p-4 rounded-xl flex flex-col items-center gap-3 cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 border border-transparent hover:border-primary/30"
            >
              <div className="text-4xl text-primary">{skill.icon}</div>
              <span className="text-sm font-medium text-gray-300">
                {skill.name}
              </span>
              <span className="text-xs text-gray-500">{skill.category}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Category Tags */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap justify-center gap-3 mt-10"
        >
          {categories.map((category) => (
            <span
              key={category}
              className="px-4 py-2 bg-gray-800/50 rounded-full text-sm text-gray-400"
            >
              {category}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
