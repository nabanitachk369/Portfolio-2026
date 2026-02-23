import React from "react";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard.jsx";

const projects = [
  {
    title: "Music Web App",
    description:
      "A responsive band music app for discovering Bangladeshi band songs. Features include music streaming, artist profiles, and album collections. Built with HTML, CSS, and MySQL for the backend.",
    techStack: ["HTML", "CSS", "MySQL", "JavaScript"],
    github: "https://github.com/your-username/music-web-app",
    liveDemo: "https://music-web-app-demo.com",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=500&h=300&fit=crop",
  },
  {
    title: "Air Quality Prediction",
    description:
      "A machine learning project that predicts Air Quality Index using K-NN and Linear Regression models. Features real-time data visualization and historical trend analysis.",
    techStack: ["Python", "Machine Learning", "Data Visualization", "Pandas"],
    github: "https://github.com/your-username/air-quality-prediction",
    liveDemo: "https://air-quality-prediction-demo.com",
    image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=500&h=300&fit=crop",
  },
  {
    title: "E-commerce Dashboard",
    description:
      "A comprehensive admin dashboard for e-commerce platforms with interactive charts, sales analytics, product management, and order tracking. Features a modern, intuitive interface.",
    techStack: ["React", "Chart.js", "Tailwind CSS", "Node.js"],
    github: "https://github.com/your-username/ecommerce-dashboard",
    liveDemo: "https://ecommerce-dashboard-demo.com",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop",
  },
  {
    title: "Portfolio 4.0",
    description:
      "This very portfolio website built with Vite and Tailwind CSS. Features a modern design with smooth animations, responsive layout, and interactive elements.",
    techStack: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/your-username/portfolio",
    liveDemo: "https://nabanita-portfolio.com",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=500&h=300&fit=crop",
  },
];

function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            My <span className="text-primary">Projects</span>
          </h2>
          <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            Some of the projects I've worked on, showcasing my skills in frontend
            development and problem-solving
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;
