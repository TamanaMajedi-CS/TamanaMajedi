import { useState } from "react";
import { motion } from "motion/react";
import { Helmet } from "@dr.pogodin/react-helmet";
import ProjectCard from "../components/ProjectCard.jsx";
import { PROJECTS } from "../data/projects.js";

const categories = [
  "All", "React", "Tailwind", "UI/UX", "Responsive",
  "HTML", "CSS", "JS", "Design", "UI Design", "Education"
];

const gridVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.05 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } }
};

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.tags.includes(filter));

  return (
    <>
      <Helmet>
        <title>Projects — Tamana Majedi</title>
        <meta
          name="description"
          content="A showcase of frontend and React projects by Tamana Majedi — blending design and code with creativity."
        />
        <meta property="og:title" content="Projects — Tamana Majedi" />
        <meta property="og:type" content="website" />
      </Helmet>

      <section className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-semibold mb-6 text-[var(--text)]">Projects</h1>

        {/* Filter chips */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`chip ${filter === cat ? "chip--active" : ""}`}
              whileHover={{ y: -2 }}
              whileTap={{ y: 0 }}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Staggered project grid */}
        <motion.div
          className="grid md:grid-cols-2 gap-6"
          variants={gridVariants}
          initial="hidden"
          animate="show"
        >
          {filteredProjects.map((project) => (
            <motion.div key={project.id} variants={itemVariants}>
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </section>
    </>
  );
}
