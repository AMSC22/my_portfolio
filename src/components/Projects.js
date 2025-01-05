import { useEffect, useState } from "react";

const Projects = () => {

  const [formStatus, setFormStatus] = useState("");
  const [projects, setProjects] = useState([]);
  const username = "AMSC22"; // Remplacez par votre nom d'utilisateur GitHub
  const token = process.env.REACT_APP_GITHUB_TOKEN; // Ajoutez ceci si vous utilisez un token (facultatif)

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch(
          `https://api.github.com/users/${username}/repos`,
          {
            headers: token
              ? { Authorization: `token ${token}` }
              : undefined,
          }
        );
        if (!response.ok) throw new Error("Erreur lors de la récupération des projets");
        const data = await response.json();
        setProjects(data);
      } catch (error) {
        setFormStatus("Désolé, erreur lors du chargement des données.");
      }
    };

    fetchProjects();
  }, [username, token]);

    return (
      <section id="projets" className="bg-gray-100 text-gray-900 py-20">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <h2 className="text-4xl font-bold font-futura text-gray-900 mb-6">
              Mes Projets
            </h2>
            <p className="text-lg text-gray-700 mb-12">
              Voici quelques-uns des projets sur lesquels j'ai travaillé.
            </p>
            {formStatus && (
              <p className="text-center text-green-500 mt-4">{formStatus}</p>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <a
              key={project.id}
              href={project.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-2">{project.name}</h3>
              <p className="text-sm text-gray-600 mb-4">
                {project.description || "Pas de description disponible."}
              </p>
              <span className="text-sm text-blue-500 font-semibold">
                Voir sur GitHub →
              </span>
            </a>
            ))}
          </div>
        </div>
      </section>
    );
  };
  
  export default Projects;
  