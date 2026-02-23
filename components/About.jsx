import React from "react";
import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaFacebook } from "react-icons/fa";

function About() {
  const socialLinks = [
    {
      name: "LinkedIn",
      icon: <FaLinkedin />,
      href: "https://linkedin.com/in/Nabanita Chakraborty",
      color: "hover:text-blue-500",
    },
    {
      name: "GitHub",
      icon: <FaGithub />,
      href: "https://github.com/your-username",
      color: "hover:text-white",
    },
    {
      name: "Facebook",
      icon: <FaFacebook />,
      href: "https://facebook.com/nabanita.chk",
      color: "hover:text-blue-600",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl font-bold text-center mb-8"
          >
            About <span className="text-primary">Me</span>
          </motion.h2>

          <motion.div
            variants={itemVariants}
            className="bg-card rounded-2xl p-8 md:p-12 shadow-lg"
          >
            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-300 leading-relaxed text-center"
            >
              I am a student of Computer Science and Engineering at Metropolitan
              University. I'm passionate about graphics and UI/UX design, and
              I'm enthusiastic about working toward becoming a skilled frontend
              developer. With a foundation in HTML and CSS, I love turning
              creative ideas into clean, interactive digital experiences.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap justify-center gap-4 mt-10"
            >
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-2 px-6 py-3 bg-gray-800/50 rounded-full text-gray-300 transition-all duration-300 hover:bg-primary/20 ${social.color}`}
                >
                  <span className="text-xl">{social.icon}</span>
                  <span className="font-medium">{social.name}</span>
                </a>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
