import { motion } from "motion/react";
import { ExternalLink, Github, ArrowRight, Star } from "lucide-react";
import TechBadge from "./TechBadge.jsx";
import ProgressBar from "./ProgressBar.jsx";
import Badge from "./UI/Badge.jsx";
import { useNavigate } from "react-router-dom";

function BadgeStatus({ status }) {
  const color =
    status === "Featured"
      ? "bg-yellow-500/10 text-yellow-300 border-yellow-500/30"
      : status === "In Progress"
      ? "bg-sky-500/10 text-sky-300 border-sky-500/30"
      : "bg-emerald-500/10 text-emerald-300 border-emerald-500/30";
  return (
    <Badge className={color}>
      <Star className="w-3 h-3 mr-1" />
      {status}
    </Badge>
  );
}

export default function ProjectCard({ project }) {
  const navigate = useNavigate();

  return (
    <motion.div
      className="card text-[var(--text)]"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      whileHover={{ y: -4, boxShadow: "var(--shadow-accent)" }}
    >
      <div className="grid md:grid-cols-2 gap-4 items-center">
        {/* Preview box */}
        <div className="card p-0 grid place-content-center aspect-video">
          {project.image ? (
            <motion.img
              src={project.image}
              alt={`${project.name} preview`}
              className="w-full h-full object-cover rounded-2xl"
              loading="lazy"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.18 }}
            />
          ) : (
            <div className="text-4xl font-black opacity-60 select-none">
              {project.name
                .split(" ")
                .map((w) => w[0])
                .slice(0, 2)
                .join("")
                .toUpperCase()}
            </div>
          )}
        </div>

        {/* Right column */}
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-xl font-semibold">{project.name}</h3>
            <BadgeStatus status={project.status} />
            {project.featured && (
              <Badge className="bg-yellow-500/10 text-yellow-300 border-yellow-500/30">
                🌟 Featured
              </Badge>
            )}
          </div>

          <p className="mt-2 text-[var(--muted)]">{project.description}</p>

          <div className="mt-2">
            {project.tech.map((t) => (
              <TechBadge key={t} label={t} />
            ))}
          </div>

          <div className="mt-3">
            <ProgressBar value={project.progress} />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href={project.live}
              className="btn-secondary"
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink className="w-4 h-4" /> Live
            </a>
            <a
              href={project.repo}
              className="btn-secondary"
              target="_blank"
              rel="noreferrer"
            >
              <Github className="w-4 h-4" /> Code
            </a>
            <motion.button
              onClick={() => navigate(`/projects/${project.id}`)}
              className="btn"
              whileHover={{ y: -1 }}
              whileTap={{ y: 0 }}
            >
              <ArrowRight className="w-4 h-4" /> Details
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
