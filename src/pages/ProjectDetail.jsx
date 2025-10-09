import { useParams } from 'react-router-dom';
import { PROJECTS } from '../data/projects.js';

export default function ProjectDetail(){
  const { id } = useParams();
  const project = PROJECTS.find(p => p.id === id);
  if(!project) return <div className="max-w-6xl mx-auto px-4 text-white py-10">Project not found.</div>;
  return (
    <div className="max-w-6xl mx-auto px-4 py-10 text-white">
      <h1 className="text-3xl font-semibold">{project.name}</h1>
      <p className="text-slate-300 mt-2">{project.description}</p>
      <div className="mt-4">
        <b>Tech:</b> {project.tech.join(', ')}
      </div>
      <div className="mt-4 flex gap-3">
        <a className="btn-secondary" href={project.live} target="_blank" rel="noreferrer">Live</a>
        <a className="btn" href={project.repo} target="_blank" rel="noreferrer">Code</a>
      </div>
    </div>
  );
}
